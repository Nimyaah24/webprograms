
// id list calling
const list = document.getElementById('list')

// get data
const getData = async () => {

    // fetch data
    const api = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php')
    console.log(api);

    // convert json
    const res = await api.json()
    //  console.log(res);

    // destructing categories
    const { categories } = res
    console.log(categories);

    //    to get element
    categories.map(e => {

        // login subcategory
        // console.log(e.strCategory);

        // creating li
        const li = document.createElement('li')

        // elements of strcate
        li.innerHTML += e.strCategory

        // list of child nodes of a specified parent node.
        list.appendChild(li)

        // creating img
        const img = document.createElement('img')

        // elements of strcate
        img.src += e.strCategoryThumb

        // list of child nodes of a specified parent node.
        list.appendChild(img)

    })

}
getData()