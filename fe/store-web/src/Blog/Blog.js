import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
function Blog(){

  const [data,setdata] = useState("");
 
  useEffect(() =>{
      axios.get("http://localhost/laravel8/laravel8/public/api/blog")
      .then(res=>{
        setdata(res.data.blog.data)
      })
      .catch(error=> console.log(error))
  },[])
  
  function renderData(){
      if(data != 0){
          return data.map((value,key) =>{
              return(
                <div className="single-blog-post" key={value.id}>
                  <h3>{value['title']}</h3>
                  <div className="post-meta">
                    <ul>
                      <li><i className="fa fa-user" /> Mac Doe</li>
                      <li><i className="fa fa-clock-o" /> 1:33 pm</li>
                      <li><i className="fa fa-calendar" /> DEC 5, 2013</li>
                    </ul>
                    <span>
                      <i className="fa fa-star" />
                      <i className="fa fa-star" />
                      <i className="fa fa-star" />
                      <i className="fa fa-star" />
                      <i className="fa fa-star-half-o" />
                    </span>
                  </div>
                  <Link to="/blog/list">
                    <img src="images/blog/blog-one.jpg" alt="" />
                    <img src={"http://localhost/laravel8/laravel8/public/upload/Blog/image/" + value['image'] } />
                  </Link>
                  <p>{value['description']}</p>
                  <Link to={`/blog/detail/${value['id']}`} className="btn btn-primary">Read More</Link>
                </div>

              )
          })
      }
  }


    return(
      
            <div className="col-sm-9">
              <div className="blog-post-area">
                <h2 className="title text-center">Latest From our Blog</h2>

                {renderData()}
                
                <div className="pagination-area">
                  <ul className="pagination">
                    <li><Link to="/blog/list" className="active">1</Link></li>
                    <li><Link to="/blog/list">2</Link></li>
                    <li><Link to="/blog/list">3</Link></li>
                    <li><Link to="/blog/list"><i className="fa fa-angle-double-right" /></Link></li>
                  </ul>
                </div>
              </div>
            </div>
         
    );
}
export default Blog;