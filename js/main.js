import { data, say, arr, animals } from './data.js'

// arr.forEach(el => {
//     console.log(el);
// })

// console.log(arr);

const btns = document.querySelectorAll('.btn')
btns.forEach(btn => {
    // console.log(btn);
    btn.addEventListener('click', function (e) {
        // console.log(e.target.dataset);
        if (e.target.dataset.id === e.target.dataset.id) {
            // console.log('hello' + e.target.dataset.id);
            let id = e.target.dataset.id
            // console.log(btn);
            let texts = document.querySelectorAll('.text')
            let titles = document.querySelectorAll('.title')


            // console.log(texts[id - 1].dataset);

            const data = {
                id: e.target.dataset.id,
                title: titles[id - 1].textContent,
                text: texts[id - 1].dataset.text
                // text: texts[id - 1].textContent
            }

            // console.log(data);

            async function setData(params) {
                const res = await fetch('http://host-func/get.php', {
                    method: 'post',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(params)
                })
                // console.log(res);
                const result = await res.json()
                console.log(result)
            }
            setData(data)
        }

    })
})

