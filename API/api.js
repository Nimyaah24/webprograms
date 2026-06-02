let list = document.getElementById('list');

        const getdata = async () => {
            try {
                const response = await fetch('/images/media/meals/llcbn01574260722.jpg/medium');
                const data = await response.json();

                const { categories } = data;

                categories.forEach(e => {
                    let li = document.createElement('li');

                    li.innerHTML = `
                        <h3>${e.strCategory}</h3>
                        <img src="${e.strCategoryThumb}" alt="${e.strCategory}">
                        <p>${e.strCategoryDescription.substring(0, 80)}...</p>
                    `;

                    list.appendChild(li);
                });

            } catch (error) {
                console.error("Error:", error);
            }
        }

        getdata();