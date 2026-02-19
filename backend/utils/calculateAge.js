module.exports = {
    getAge: (dateString) => {
        const today = new Date();
        const birthDate = new Date(dateString);
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    },
    getDateOfByAge: (age)=>{
        const date = new Date();
        const y = date.getFullYear()-age;
        date.setFullYear(y);
        // const day = date.toLocaleDateString('default', { day: '2-digit' });
        // const month = date.toLocaleDateString('default', { month: '2-digit' });
        // const year = date.toLocaleDateString('default', { year: 'numeric' });
        // // return `${year}-${month}-${day}`;
        return date.toISOString();
    }
}






