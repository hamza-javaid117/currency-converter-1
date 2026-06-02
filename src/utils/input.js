function setNumber(currInput, setState){
    if(isNaN(Number(currInput))){
        return;
    }
    setState(currInput)
}



export {
    setNumber
};

