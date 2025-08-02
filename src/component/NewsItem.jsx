import React from 'react';
const NewsItem = (props) => {
    let { title, description, imageurl,url,author,date } = props;

    return (
      <div className="my-3">
        <div className="card" >
          <img src={!imageurl?"https://image.cnbcfm.com/api/v1/image/108172126-17525904522025-07-15t143337z_874163277_rc21nfau9y7k_rtrmadp_0_usa-stocks.jpeg?v=1752590561&w=1920&h=1080":imageurl} className="card-img-top" alt="news" />
          <div className="card-body">
            <h5 className="card-title">{title}...</h5>
            <p className="card-text">{description}...</p>
            <p className="card-text"><small class="text-muted">By {!author?"Unknown":author} on {date=new Date(date).toGMTString()}</small></p>
            <a href={url} target="_blank"  rel="noreferrer"  className="btn btn-dark">Read More</a>
          </div>
        </div>
      </div>
    );
}

export default NewsItem;
