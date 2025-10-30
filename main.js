const http = require('http');
const cheerio = require('cheerio')
const fs = require("fs");


let allbooks = [];
let i = 1;
const START_URL = 'http://books.toscrape.com/';

scrapePage(START_URL)

function scrapePage(url){
    
    console.log(`--- ЗАВАНТАЖЕННЯ СТОРІНКИ: ${url} ---`);

    http.get(url, function(res) {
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
        const nextPageLink = $('.next a').attr('href');
        
       

        allProducts.each(function(index, element) {   
            const text = $(element).find('h3 a').text();
            const href = $(element).find('h3 a').attr('href');
            const price = $(element).find('.price_color').text();
           
            

            
            
            allbooks.push({'Елемент пошуку':i,'Назва:':text,'Ціна:':price, 'Адреса:': href})
            //console.log('Елемени пошуку:',i,"Назва:", text,"Ціна:",price, ' | Адреса:', href);
            i++
            
        });
        
        

            if(nextPageLink){
                const nextUrl = new URL(nextPageLink, url).href;
                scrapePage(nextUrl);
            }
            else{
                console.log('--- Скрапінг завершено. Всі сторінки оброблено. ---');
                savetofile(allbooks)
            }
    
    });
    
    

})
}

    function savetofile(data){

        const jsonData=JSON.stringify(data,null,2);

        fs.writeFile("books.json",jsonData,function(err){
            if(err)
            {
                console.error('Сталася помилка під час запису файлу:', err);
            }
            else{
                console.log('Файл "books.json" успішно збережено!');
            }
            })
    }



