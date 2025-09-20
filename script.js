
        const input = document.querySelector('#input')
        const Addbtn = document.querySelector('#Addbtn')
        const listItems = document.querySelector('.list')

        
        const getArrLocal = () => {
            return JSON.parse(localStorage.getItem("todoList"))
        }

        let listArr = getArrLocal() || []

         const updateArr = (arr) => {
            localStorage.setItem("todoList", JSON.stringify(arr))
        }

        const addLocalElements = (ele) => {
            let div = document.createElement('div')
            div.classList.add('item')
            div.innerHTML = `<h4 class="itemText mark">${ele}</h4><button class="deletebtn">Delete</button>`;
            listItems.append(div)
        }

       

        const handleAddElement = (event) => {
            const inpval = input.value.trim()
            
            event.preventDefault()
            if(!listArr.includes(inpval) && inpval!='')
            {
                listArr.push(inpval)
                listArr = [...new Set(listArr)]
                console.log(listArr)
                localStorage.setItem("todoList", JSON.stringify(listArr))

                
                
                addLocalElements(input.value)
            }
            input.value = ''
        }
        Addbtn.addEventListener('click', handleAddElement)


        const showtodolist = () => {
            listArr.forEach((ele) => {
                addLocalElements(ele)
            })
        }
        showtodolist()

        const removeItem = (e) => {
            const deleteEle = e.target.previousSibling.innerText;
            const parentEle = e.target.parentElement;
            //console.log(parentEle)
            listArr = listArr.filter((ele) => {
                return ele !== deleteEle
            })
            updateArr(listArr)
            parentEle.remove()
        }

        listItems.addEventListener('click', (e) => {
            e.preventDefault()
            if(e.target.classList.contains('deletebtn')){
                removeItem(e)
            }
            else if(e.target.classList.contains('mark'))
            {
                console.log(e.target)
                e.target.classList.toggle('done')
            }
        })
    