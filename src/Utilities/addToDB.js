const getStoredBook = () => {
    const storedBookStr = localStorage.getItem("readlist");

    if (storedBookStr) {
        const storedBookData =  JSON.parse(storedBookStr);
        return storedBookData;
    }
    else {
        return [];
    }
}
const addToStoreDB = (id) => {
    const storedBookData = getStoredBook();

    if (storedBookData.includes(id)) {
        alert ("This book already exists in Read list");
    }
    else {
        storedBookData.push(id);
        const data = JSON.stringify(storedBookData);
        localStorage.setItem("readlist", data);
    }
}

export {addToStoreDB, getStoredBook};
