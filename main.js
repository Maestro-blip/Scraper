const http = require('http');
const cheerio = require('cheerio')
const fs = require("fs")

http.get('http://books.toscrape.com/', function(res) {
    console.log('Сервер відповів. Статус:', res.statusCode)
    let html = '';

     res.on('data',function(chunk){
        html += chunk;
        console.log('Отримано шматок даних...');
    })

    res.on('end',function(){
        console.log('Отримання шматочків даних завершенно');

        const $ = cheerio.load(html);
        
        const allProducts = $('.product_pod');
        console.log(allProducts);
       
        let i=0;
        let books =[];

        allProducts.each(function(index, element) {
           
            const text = $(element).find('h3 a').text();
            const href = $(element).find('h3 a').attr('href');
            const price = $(element).find('.price_color').text();
            let getpage = $('.next a').attr('href');
            

            books[i]={'Елемент пошуку':i,'Назва:':text,'Ціна:':price, 'Адреса:': href};
            
            console.log('Елемени пошуку:',i,"Назва:", text,"Ціна:",price, ' | Адреса:', href);
            i++
            console.log(getpage);
        });

        const jsonData=JSON.stringify(books,null,2);
        fs.writeFile('books.json',jsonData,function(err){
        if(err)
        {
            console.error('Сталася помилка під час запису файлу:', err);
        }
        else{
            console.log('Файл "books.json" успішно збережено!');
        }
        })
    });
    

})

