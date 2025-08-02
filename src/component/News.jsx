import React, { useEffect, useState } from "react";
import NewsItem from "./NewsItem"; 
import Spinner from "./Spinner";
import PropTypes from 'prop-types';
import InfiniteScroll from "react-infinite-scroll-component";
const News = (props) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
 
 
//   async updateNews(){
    
//     props.setProgress(10);
//     try{
//     let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}
//     &apiKey=${props.apiKey}&page=${page}&pageSize=${props.pageSize}`;
//     setLoading(true);
//     let data = await fetch(url);
//     let parsedData = await data.json();
//     console.log(parsedData);
//     setArticles(parsedData.articles);
//     setTotalResults(parsedData.totalResults);
//     setLoading(false);
//     console.log("URL:", url);
// console.log("Fetched Data:", parsedData);
//     }
//     catch(e){
//       console.log(e);
//     }
//   }
  const updateNews=async () => {
    props.setProgress(10);
    try {
      let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pageSize=${props.pageSize}`;
      
      console.log("URL:", url); // Log the full URL
  
      setLoading(true);
  
      let data = await fetch(url);
      let parsedData = await data.json();
  
      console.log("Fetched Data:", parsedData); // Log full API response
  
      // Check if data.articles exists
      // if (!parsedData.articles || parsedData.articles.length === 0) {
      //   console.warn("No articles found.");
      // }
      setArticles(parsedData.articles);
      setTotalResults(parsedData.totalResults);
      setLoading(false);
  
      props.setProgress(100);
    } catch (error) {
      console.error(" Error fetching news:", error);
    }
  }
  
  
  useEffect(() => {
    updateNews();
  }, []);
//     console.log("componentDidMount");
//     let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=aa1c44b4b2d24791b9d1a3eeb594f06d&page=1&pageSize=${props.pageSize}`;
//     setLoading(true);
//     let data = await fetch(url);
//     let parsedData = await data.json();
//     console.log(parsedData);
//     setArticles(parsedData.articles);
//     setTotalResults(parsedData.totalResults);
//     setLoading(false);
//     console.log("URL:", url);
// console.log("Fetched Data:", parsedData);


 const handlePrevious=async()=>{
  //   console.log("Previous");
  //   let url =
  //   `https://cors-anywhere.herokuapp.com/https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=aa1c44b4b2d24791b9d1a3eeb594f06d&page=${this.state.page-1}&pageSize=${props.pageSize}`;
  //   setLoading(true);
  // let data = await fetch(url);
  // let parsedData = await data.json();
  // console.log(parsedData);
  // this.setState({ articles: parsedData.articles });
  // this.setState({
  //   page:this.state.page-1,
  //   loading:false,
  // })
  setPage(page-1);
  updateNews();
  }
 const handleNext=async()=>{
// console.log("Next");
    
//     let url =
//       `https://cors-anywhere.herokuapp.com/https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=aa1c44b4b2d24791b9d1a3eeb594f06d&page=${this.state.page+1}&pageSize=${props.pageSize}`;
//     setState({loading:true});
//     let data = await fetch(url);
//     let parsedData = await data.json();
//     console.log(parsedData);
//     setState({ articles: parsedData.articles });
//    setState({
//       page:page+1,
//       loading:false,
    //})
    
    setPage(page+1);
    updateNews();
  }
  const fetchMoreData = async()=>{
    const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&
    apiKey=${props.apiKey}&page=${page+1}&pageSize=${props.pageSize}`;
    setPage(page+1);
    setLoading(true);
    let data = await fetch(url);
    let parsedData = await data.json();
    console.log(parsedData);
    setArticles(articles.concat(parsedData.articles));
    setTotalResults(parsedData.totalResults);
    setLoading(false);
    console.log("URL:", url);
console.log("Fetched Data:", parsedData);
  }

    console.log("render");
    return (
      <>
        <h2 className="text-center" style={{margin:"35px 0px",marginTop:"60px"}}>News App</h2>
        {loading && <Spinner/>}
        
        
          <InfiniteScroll
           dataLength={articles ? articles.length : 0}

            next={fetchMoreData}
            hasMore={
              articles &&
              totalResults &&
              articles.length < totalResults
            }
            loader={<Spinner/>}
          >
            <div className="container">
            <div className="row">
            {articles &&
  articles.length > 0 &&
  articles.map((element, index) => {
    if (!element || !element.title) return null; // Skip if article is undefined or missing title

    return (
      <div className="col-md-4" key={index}>
        <NewsItem
          title={element.title.slice(0, 45)}
          description={element.description ? element.description.slice(0, 88) : "No description available"}
          imageurl={element.urlToImage || "https://via.placeholder.com/150"}  // fallback image
          url={element.url}
          author={element.author || "Unknown"}
          date={element.publishedAt || "Unknown date"}
        />
      </div>
    );
  })}

          </div>
          </div>
          </InfiniteScroll>
      </>
    );
  }

News.propTypes={
  country: PropTypes.string,
  pageSize: PropTypes.number,
  category: PropTypes.string,
}
News.defaultProps={
  country: "us",
  pageSize: 5,
  category: "general",
}
export default News;
