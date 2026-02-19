# Android Integration Guide - Chunked Upload API (MVVM + Jetpack)

This guide demonstrates how to integrate the chunked upload API for images and videos in your Android application using Kotlin, MVVM architecture, and Android Jetpack components.

## API Endpoints

- **POST** `/chunk` - Upload file chunks
- **GET** `/media/:id` - Get media by ID

## Setup Dependencies

Add these dependencies to your `build.gradle` (app level):

```gradle
dependencies {
    // OkHttp & Gson
    implementation 'com.squareup.okhttp3:okhttp:4.12.0'
    implementation 'com.google.code.gson:gson:2.10.1'
    
    // Coroutines
    implementation 'org.jetbrains.kotlinx:kotlinx-coroutines-android:1.7.3'
    implementation 'org.jetbrains.kotlinx:kotlinx-coroutines-core:1.7.3'
    
    // Jetpack Components
    implementation 'androidx.lifecycle:lifecycle-viewmodel-ktx:2.7.0'
    implementation 'androidx.lifecycle:lifecycle-livedata-ktx:2.7.0'
    implementation 'androidx.lifecycle:lifecycle-runtime-ktx:2.7.0'
    implementation 'androidx.activity:activity-ktx:1.8.2'
    implementation 'androidx.fragment:fragment-ktx:1.6.2'
    
    // Optional: Image loading
    implementation 'com.github.bumptech.glide:glide:4.16.0'
}
```

Add permissions to `AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.READ_MEDIA_IMAGES" />
<uses-permission android:name="android.permission.READ_MEDIA_VIDEO" />
```

## Architecture Overview

```
UI Layer (Activity/Fragment) 
    ↓ observes
ViewModel (handles UI logic)
    ↓ calls
Repository (data source)
    ↓ uses
Service (API calls)
```

## Data Models

```kotlin
// API Response Models
data class MediaUploadResponse(
   1. Service Layer - API Communication

```kotlin
import android.content.Context
import android.net.Uri
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import okhttp3.*
import okhttp3.MediaType.Companion.toMediaTypeOrNull
import okhttp3.RequestBody.Companion.asRequestBody
import com.google.gson.Gson
import java.io.File
    object Idle : UploadState()
    data class Uploading(val progress: Int, val current: Int, val total: Int) : UploadState()
    data class Success(val media: MediaUploadResponse) : UploadState()
    data class Error(val message: String) : UploadState()
}

sealed class MediaLoadState {
    object Loading : MediaLoadState()
    data class Success(val media: MediaUploadResponse) : MediaLoadState()
    data class Error(val message: String) : MediaLoadState()
}
```

## Chunked Upload Implementation

```kotlin
import android.content.Context
import android.net.Uri
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import okhttp3.*
import okhttp3.MediaType.Companion.toMediaTypeOrNull
import okhttp3.RequestBody.Companion.asRequestBody
import okhttp3.RequestBody.Companion.toRequestBody
import com.google.gson.Gson
import java.io.File
import java.io.FileInputStream
import java.io.FileOutputStream
import java.util.UUID

class ChunkedUploadService(private val context: Context) {
    
    private val client = OkHttpClient.Builder()
        .connectTimeout(60, java.util.concurrent.TimeUnit.SECONDS)
        .writeTimeout(60, java.util.concurrent.TimeUnit.SECONDS)
        .readTimeout(60, java.util.concurrent.TimeUnit.SECONDS)
        .build()
    
    private val gson = Gson()
    private val baseUrl = "YOUR_SERVER_URL" // e.g., "http://192.168.1.100:3000"
    
    companion object {
        private const val CHUNK_SIZE = 1024 * 1024 // 1MB chunks
    }
    
    /**
     * Upload a file (image or video) in chunks
     * @param fileUri Uri of the file to upload
     * @param userId User ID
     * @param fileType "image" or "video"
     * @param onProgress Progress callback (current chunk, total chunks)
     * @return MediaUploadResponse on success
     */
    suspend fun uploadFileInChunks(
        fileUri: Uri,
        userId: Int,
        fileType: String,
        onProgress: (current: Int, total: Int) -> Unit = { _, _ -> }
    ): Result<MediaUploadResponse> = withContext(Dispatchers.IO) {
        try {
            val inputStream = context.contentResolver.openInputStream(fileUri)
                ?: return@withContext Result.failure(Exception("Cannot open file"))
            
            val fileName = getFileName(fileUri)
            val fileId = UUID.randomUUID().toString()
            val fileSize = inputStream.available()
            val totalChunks = (fileSize + CHUNK_SIZE - 1) / CHUNK_SIZE
            
            var lastResponse: MediaUploadResponse? = null
            
            for (chunkIndex in 0 until totalChunks) {
                val chunkData = ByteArray(CHUNK_SIZE)
                val bytesRead = inputStream.read(chunkData)
                val actualChunk = chunkData.copyOf(bytesRead)
                
                val response = uploadChunk(
                    fileId = fileId,
                    chunkIndex = chunkIndex,
                    totalChunks = totalChunks,
                    fileName = fileName,
                    fileType = fileType,
                    userId = userId,
                    chunkData = actualChunk
                )
                
                response.onSuccess { uploadResponse ->
                    if (uploadResponse.id != 0) {
                        lastResponse = uploadResponse
                    }
                    onProgress(chunkIndex + 1, totalChunks)
                }.onFailure {
                    inputStream.close()
                    return@withContext Result.failure(it)
                }
            }
            
            inputStream.close()
            
            lastResponse?.let {
                Result.success(it)
            } ?: Result.failure(Exception("Upload completed but no response received"))
            
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
    
    /**
     * Upload a single chunk
     */
    private suspend fun uploadChunk(
        fileId: String,
        chunkIndex: Int,
        totalChunks: Int,
        fileName: String,
        fileType: String,
        userId: Int,
        chunkData: ByteArray
    ): Result<MediaUploadResponse> = withContext(Dispatchers.IO) {
        try {
            // Create temp file for chunk
            val tempFile = File(context.cacheDir, "chunk_$chunkIndex")
            FileOutputStream(tempFile).use { it.write(chunkData) }
            
            val requestBody = MultipartBody.Builder()
                .setType(MultipartBody.FORM)
                .addFormDataPart("fileId", fileId)
                .addFormDataPart("chunkIndex", chunkIndex.toString())
                .addFormDataPart("totalChunks", totalChunks.toString())
                .addFormDataPart("fileName", fileName)
                .addFormDataPart("fileType", fileType)
                .addFormDataPart("userId", userId.toString())
                .addFormDataPart(
                    "chunk",
                    tempFile.name,
                    tempFile.asRequestBody("application/octet-stream".toMediaTypeOrNull())
                )
                .build()
            
            val request = Request.Builder()
                .url("$baseUrl/chunk")
                .post(requestBody)
                .build()
            
            val response = client.newCall(request).execute()
            val responseBody = response.body?.string()
            
            tempFile.delete()
            
            if (response.isSuccessful && responseBody != null) {
                // Check if this is the final response with media data
                if (responseBody.contains("\"id\"")) {
                    val mediaResponse = gson.fromJson(responseBody, MediaUploadResponse::class.java)
                    Result.success(mediaResponse)
                } else {
                    // Intermediate chunk response
                    Result.success(MediaUploadResponse(0, null, null, false, false))
                }
            } else {
                Result.failure(Exception("Upload failed: ${response.code} - $responseBody"))
            }
            
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
    
    /**
     * Get media by ID
     */
    suspend fun getMediaById(mediaId: Int): Result<MediaUploadResponse> = withContext(Dispatchers.IO) {
        try {
            val request = Request.Builder()
                .url("$baseUrl/media/$mediaId")
                .get()
                .build()
            
            val response = client.newCall(request).execute()
            val responseBody = response.body?.string()
            
            if (response.isSuccessful && responseBody != null) {
                val mediaResponse = gson.fromJson(responseBody, MediaUploadResponse::class.java)
                Result.success(mediaResponse)
            } else {
                Result.failure(Exception("Failed to get media: ${response.code}"))
            }
            
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
    
    /**
     * Get file name from Uri
     */
    private fun getFileName(uri: Uri): String {
        var fileName = "file_${System.currentTimeMillis()}"
        context.contentResolver.query(uri, null, null, null, null)?.use { cursor ->
            val nameIndex = cursor.getColumnIndex(android.provider.OpenableColumns.DISPLAY_NAME)
            cursor.moveToFirst()
            fileName = cursor.getString(nameIndex)
        }
        return fileName
    }
}
```

## Usage in Activity/Fragment

```2. Repository Layer - Data Management

```kotlin
import android.content.Context
import android.net.Uri
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.flow

class MediaRepository(context: Context) {
    
    private val uploadService = ChunkedUploadService(context)
    
    fun uploadMedia(
        fileUri: Uri,
        userId: Int,
        fileType: String
    ): Flow<UploadState> = flow {
        emit(UploadState.Idle)
        
        uploadService.uploadFileInChunks(
            fileUri = fileUri,
            userId = userId,
            fileType = fileType,
            onProgress = { current, total ->
                val progress = (current * 100) / total
                emit(UploadState.Uploading(progress, current, total))
            }
        ).onSuccess { media ->
            emit(UploadState.Success(media))
        }.onFailure { error ->
            emit(UploadState.Error(error.message ?: "Upload failed"))
        }
    }
    
    suspend fun getMediaById(mediaId: Int): Result<MediaUploadResponse> {
        return uploadService.getMediaById(mediaId)
    }
}
```

## 3. ViewModel - UI Logic

```kotlin
import android.app.Application
import android.net.Uri
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.launch

class MediaUploadViewModel(application: Application) : AndroidViewModel(application) {
    
    private val repository = MediaRepository(application)
    
    private val _uploadState = MutableLiveData<UploadState>(UploadState.Idle)
    val uploadState: LiveData<UploadState> = _uploadState
    
    private val _mediaLoadState = MutableLiveData<MediaLoadState>()
    val mediaLoadState: LiveData<MediaLoadState> = _mediaLoadState
    
    fun uploadImage(imageUri: Uri, userId: Int) {
        uploadMedia(imageUri, userId, "image")
    }
    
    fun uploadVideo(videoUri: Uri, userId: Int) {
        uploadMedia(videoUri, userId, "video")
    }
    
    private fun uploadMedia(fileUri: Uri, userId: Int, fileType: String) {
        viewModelScope.launch {
            repository.uploadMedia(fileUri, userId, fileType)
                .collect { state ->
                    _uploadState.postValue(state)
                }
        }
    }
    
    fun getMediaById(mediaId: Int) {
        viewModelScope.launch {
            _mediaLoadState.postValue(MediaLoadState.Loading)
            
            repository.getMediaById(mediaId)
                .onSuccess { media ->
                    _mediaLoadState.postValue(MediaLoadState.Success(media))
                }
                .onFailure { error ->
                    _mediaLoadState.postValue(MediaLoadState.Error(error.message ?: "Failed to load media"))
                }
        }
    }
    
    fun resetUploadState() {
        _uploadState.value = UploadState.Idle
    }
}
```

## 4. UI Layer - Activity Implementation

```kotlin
import android.net.Uri
import android.os.Bundle
import android.view.View
import android.widget.Button
import android.widget.ProgressBar
import android.widget.TextView
import android.widget.Toast
import androidx.activity.result.contract.ActivityResultContracts
import androidx.activity.viewModels
import androidx.appcompat.app.AppCompatActivity

class UploadActivity : AppCompatActivity() {
    
    private val viewModel: MediaUploadViewModel by viewModels()
    private val userId = 123 // Replace with actual user ID
    
    // UI Components
    private lateinit var btnPickImage: Button
    private lateinit var btnPickVideo: Button
    private lateinit var progressBar: ProgressBar
    private lateinit var tvProgress: TextView
    private lateinit var tvStatus: TextView
    
    // Image picker
    private val imagePickerLauncher = registerForActivityResult(
        ActivityResultContracts.GetContent()
    ) { uri: Uri? ->
        uri?.let { viewModel.uploadImage(it, userId) }
    }
    
    // Video picker
    private val videoPickerLauncher = registerForActivityResult(
        ActivityResultContracts.GetContent()
    ) { uri: Uri? ->
        uri?.let { viewModel.uploadVideo(it, userId) }
    }
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_upload)
        
        initViews()
        setupObservers()
        setupListeners()
    }
    
    private fun initViews() {
        btnPickImage = findViewById(R.id.btnPickImage)
        btnPickVideo = findViewById(R.id.btnPickVideo)
        progressBar = findViewById(R.id.progressBar)
        tvProgress = findViewById(R.id.tvProgress)
        tvStatus = findViewById(R.id.tvStatus)
    }
    
    private fun setupObservers() {
        // Observe upload state
        viewModel.uploadState.observe(this) { state ->
            when (state) {
                is UploadState.Idle -> {
                    showLoading(false)
                    tvStatus.text = "Ready to upload"
                }
                
                is UploadState.Uploading -> {
                    showLoading(true)
                    progressBar.progress = state.progress
                    tvProgress.text = "Uploading: ${state.current}/${state.total} chunks (${state.progress}%)"
                    tvStatus.text = "Uploading..."
                }
                
                is UploadState.Success -> {
                    showLoading(false)
                    val mediaType = if (state.media.isImage) "Image" else "Video"
                    tvStatus.text = "$mediaType uploaded successfully!"
                    
                    Toast.makeText(
                        this,
                        "$mediaType uploaded! ID: ${state.media.id}",
                        Toast.LENGTH_LONG
                    ).show()
                    
                    // Reset state after 2 seconds
                    tvStatus.postDelayed({
                        viewModel.resetUploadState()
                    }, 2000)
   Advanced Features

### 1. Add Loading Dialog

```kotlin
class LoadingDialog {
    companion object {
        fun show(context: Context, message: String): AlertDialog {
            val builder = AlertDialog.Builder(context)
            val inflater = LayoutInflater.from(context)
            val view = inflater.inflate(R.layout.dialog_loading, null)
            
            view.findViewById<TextView>(R.id.tvMessage).text = message
            
            builder.setView(view)
            builder.setCancelable(false)
            
            return builder.create().apply { show() }
        }
    }
}

// Usage in Activity
private var loadingDialog: AlertDialog? = null

private fun showLoading(show: Boolean, message: String = "Uploading...") {
    if (show) {
        loadingDialog = LoadingDialog.show(this, message)
    } else {
        loadingDialog?.dismiss()
        loadingDialog = null
    }
}
```

### 2. Retry Failed Uploads

```kotlin
class MediaUploadViewModel(application: Application) : AndroidViewModel(application) {
    
    private var lastUploadParams: Triple<Uri, Int, String>? = null
    
    fun uploadMedia(fileUri: Uri, userId: Int, fileType: String) {
        lastUploadParams = Triple(fileUri, userId, fileType)
        
        viewModelScope.launch {
            repository.uploadMedia(fileUri, userId, fileType)
                .collect { state ->
                    _uploadState.postValue(state)
                }
        }
    }
    
    fun retryLastUpload() {
        lastUploadParams?.let { (uri, userId, fileType) ->
            uploadMedia(uri, userId, fileType)
        }
    }
}
```

### 3. Multiple File Upload Queue

```kotlin
class MediaUploadViewModel(application: Application) : AndroidViewModel(application) {
    
    private val uploadQueue = mutableListOf<Triple<Uri, Int, String>>()
    private var isUploading = false
    
    fun addToUploadQueue(fileUri: Uri, userId: Int, fileType: String) {
        uploadQueue.add(Triple(fileUri, userId, fileType))
        if (!isUploading) {
            processNextUpload()
        }
    }
    
    private fun processNextUpload() {
        if (uploadQueue.isEmpty()) {
            isUploading = false
            return
        }
        
        isUploading = true
        val (uri, userId, fileType) = uploadQueue.removeAt(0)
        
        viewModelScope.launch {
            repository.uploadMedia(uri, userId, fileType)
                .collect { state ->
                    _uploadState.postValue(state)
                    
                    if (state is UploadState.Success || state is UploadState.Error) {
                        processNextUpload()
                    }
                }
        }
    }
}
```

## Notes

1. **Base URL**: Update `baseUrl` in ChunkedUploadService with your server address
2. **Chunk Size**: Default is 1MB, adjust `CHUNK_SIZE` based on your needs
3. **Permissions**: Ensure you handle runtime permissions for Android 6.0+
4. **Network Security**: For HTTP connections on Android 9+, add network security config
5. **MVVM Pattern**: Separates concerns - UI observes ViewModel, ViewModel uses Repository, Repository uses Service
6. **Progress Tracking**: Real-time progress updates through StateFlow/LiveData
7. **Lifecycle Aware**: Uses viewModelScope for automatic cleanup
8. **Configuration Changes**: ViewModel survives configuration changes (rotation, etc.)
                        "Error: ${state.message}",
                        Toast.LENGTH_LONG
                    ).show()
                }
            }
        }
        
        // Observe media load state
        viewModel.mediaLoadState.observe(this) { state ->
            when (state) {
                is MediaLoadState.Loading -> {
                    // Show loading indicator
                }
                
                is MediaLoadState.Success -> {
                    // Display media
                    displayMedia(state.media)
                }
                
                is MediaLoadState.Error -> {
                    Toast.makeText(this, state.message, Toast.LENGTH_SHORT).show()
                }
            }
        }
    }
    
    private fun setupListeners() {
        btnPickImage.setOnClickListener {
            imagePickerLauncher.launch("image/*")
        }
        
        btnPickVideo.setOnClickListener {
            videoPickerLauncher.launch("video/*")
        }
    }
    
    private fun showLoading(show: Boolean) {
        progressBar.visibility = if (show) View.VISIBLE else View.GONE
        tvProgress.visibility = if (show) View.VISIBLE else View.GONE
        btnPickImage.isEnabled = !show
        btnPickVideo.isEnabled = !show
    }
    
    private fun displayMedia(media: MediaUploadResponse) {
        // TODO: Display the media based on type
        if (media.isImage) {
            // Load image using Glide
            // Glide.with(this).load(media.image_url).into(imageView)
        } else if (media.isVideo) {
            // Setup video player with media.video_url
        }
    }
}
```

## 5. Layout XML - activity_upload.xml

```xml
<?xml version="1.0" encoding="utf-8"?>
<androidx.constraintlayout.widget.ConstraintLayout 
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:padding="16dp">
    
    <TextView
        android:id="@+id/tvTitle"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Upload Media"
        android:textSize="24sp"
        android:textStyle="bold"
        app:layout_constraintTop_toTopOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent"
        android:layout_marginTop="32dp"/>
    
    <Button
        android:id="@+id/btnPickImage"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:text="Pick Image"
        android:layout_marginTop="32dp"
        app:layout_constraintTop_toBottomOf="@id/tvTitle"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent"/>
    
    <Button
        android:id="@+id/btnPickVideo"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:text="Pick Video"
        android:layout_marginTop="16dp"
        app:layout_constraintTop_toBottomOf="@id/btnPickImage"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent"/>
    
    <ProgressBar
        android:id="@+id/progressBar"
        style="?android:attr/progressBarStyleHorizontal"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:layout_marginTop="32dp"
        android:visibility="gone"
        app:layout_constraintTop_toBottomOf="@id/btnPickVideo"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent"/>
    
    <TextView
        android:id="@+id/tvProgress"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Uploading: 0/0 chunks (0%)"
        android:layout_marginTop="8dp"
        android:visibility="gone"
        app:layout_constraintTop_toBottomOf="@id/progressBar"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent"/>
    
    <TextView
        android:id="@+id/tvStatus"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Ready to upload"
        android:textSize="16sp"
        android:layout_marginTop="16dp"
        app:layout_constraintTop_toBottomOf="@id/tvProgress"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent"/>
    
</androidx.constraintlayout.widget.ConstraintLayout>
```

## Alternative: Using Fragment

```kotlin
import android.net.Uri
import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Toast
import androidx.activity.result.contract.ActivityResultContracts
import androidx.fragment.app.Fragment
import androidx.fragment.app.viewModels
import androidx.lifecycle.lifecycleScope
import kotlinx.coroutines.launch

class UploadFragment : Fragment() {
    
    private val viewModel: MediaUploadViewModel by viewModels()
    private val userId = 123 // Replace with actual user ID
    
    private val imagePickerLauncher = registerForActivityResult(
        ActivityResultContracts.GetContent()
    ) { uri: Uri? ->
        uri?.let { viewModel.uploadImage(it, userId) }
    }
    
    private val videoPickerLauncher = registerForActivityResult(
        ActivityResultContracts.GetContent()
    ) { uri: Uri? ->
        uri?.let { viewModel.uploadVideo(it, userId) }
    }
    
    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View? {
        return inflater.inflate(R.layout.fragment_upload, container, false)
    }
    
    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        setupObservers()
        // Setup UI listeners similar to Activity
    }
    
    private fun setupObservers() {
        viewModel.uploadState.observe(viewLifecycleOwner) { state ->
            // Handle upload state
            when (state) {
                is UploadState.Uploading -> {
                    // Update progress
                }
                is UploadState.Success -> {
                    Toast.makeText(context, "Upload successful!", Toast.LENGTH_SHORT).show()
                }
                is UploadState.Error -> {
                    Toast.makeText(context, state.message, Toast.LENGTH_SHORT).show()
                }
                else -> {}
            }

```

## Retrofit Alternative (Optional)

If you prefer using Retrofit:

```kotlin
interface UploadApi {
    
    @Multipart
    @POST("chunk")
    suspend fun uploadChunk(
        @Part("fileId") fileId: RequestBody,
        @Part("chunkIndex") chunkIndex: RequestBody,
        @Part("totalChunks") totalChunks: RequestBody,
        @Part("fileName") fileName: RequestBody,
        @Part("fileType") fileType: RequestBody,
        @Part("userId") userId: RequestBody,
        @Part chunk: MultipartBody.Part
    ): Response<MediaUploadResponse>
    
    @GET("media/{id}")
    suspend fun getMediaById(@Path("id") id: Int): Response<MediaUploadResponse>
}
```

## Notes

1. **Base URL**: Update `baseUrl` in the code with your server address
2. **Chunk Size**: Default is 1MB, adjust `CHUNK_SIZE` based on your needs
3. **Permissions**: Ensure you handle runtime permissions for Android 6.0+
4. **Network Security**: For HTTP connections on Android 9+, add network security config
5. **Error Handling**: Implement retry logic for failed chunks if needed
6. **Progress Tracking**: The `onProgress` callback helps you show upload progress to users

## Testing

1. Start your Node.js server
2. Update the `baseUrl` with your server IP (for emulator, use `10.0.2.2:PORT`)
3. Run the Android app
4. Select an image or video to upload
5. Monitor the upload progress and verify the response

## Response Format

When upload completes, you'll receive:

```json
{
    "id": 1,
    "image_url": "uploads/final/1737363200000-image.jpg",
    "video_url": null,
    "isImage": true,
    "isVideo": false
}
```

Or for videos:

```json
{
    "id": 2,
    "image_url": null,
    "video_url": "uploads/final/1737363300000-video.mp4",
    "isImage": false,
    "isVideo": true
}
```
