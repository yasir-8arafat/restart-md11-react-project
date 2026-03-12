// const getDataFromLocalStorage = () => {
//     const stringData = localStorage.getItem("x");
//     if (stringData) {
//         const convertArrData = JSON.parse(stringData);
//         return convertArrData;
//     }
//     return [];
// }

// const stringifyAndSetTheArrdata = (totalArr) => {
//     const stringifyData = JSON.stringify(totalArr);
//     localStorage.setItem("x", stringifyData);
// }

// const addDataToLocalStorage = (id) => {
//     const getCurrentArrData = getDataFromLocalStorage();
//     getCurrentArrData.push(id);
//     stringifyAndSetTheArrdata(getCurrentArrData);
// }
const getDataFromLocalStorage = () => {
    const getStringData = localStorage.getItem("xyz");
    if (getStringData) {
        const convertStringToArr = JSON.parse(getStringData);
        return convertStringToArr;
    }
    return [];
}
const setDataToLocalStorage = (ArrayData) => {
    const convertToString = JSON.stringify(ArrayData);
    localStorage.setItem("xyz", convertToString);
}

const combineArr = (id) => {
    const currentStorageData = getDataFromLocalStorage();
    currentStorageData.push(id);
    setDataToLocalStorage(currentStorageData);
}

const remveItem = (id) => {
    const currentStorageData = getDataFromLocalStorage();
    const remainId = currentStorageData.filter(eachId => eachId !== id)
    setDataToLocalStorage(remainId);
}
export { getDataFromLocalStorage as getData, combineArr as addData, remveItem };
