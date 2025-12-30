import React, { useEffect, useState } from 'react'
import NewsItem from './NewsItem';
const News = ({category}) => {
    //create a state to store the news articles
    const[article,setArticle]=useState([]);
    //useEffect runs when the category changes
    useEffect(()=>{
        //Fetch API url
        fetch(`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=602a8ac7b4694bf1bd0ab8c05f72b004`)
        .then(res=>res.json())
        .then(data=>{
            setArticle(data.articles || []);
        });
    },[category]);


  return (
    <div>
        <p>{category}News</p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"15px"}}>
            {/*Looping through articles */}
            {article.map((news,index)=>(
             <NewsItem
             key={index}
             title={news.title}
             description={news.description}
             image={news.urlToImage}
             url={news.url}
             />
            ))
            }
        </div>
    </div>
    
  )
}

export default News