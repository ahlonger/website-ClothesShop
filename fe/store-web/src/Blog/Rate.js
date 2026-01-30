import axios from "axios";
import {useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import StarRatings from "react-star-ratings";
function Rate(props){
    const [rating,setRating] = useState(0);
    const [vote,setVoteCount] = useState(0);
    const navigate = useNavigate();
    const idBlog = props.idBlog;
    
    function changeRating(newRating,name){       
    // Lấy dữ liệu đăng ký từ localStorage
    const getdata = JSON.parse(localStorage.getItem("save"));
    console.log(getdata);
    if (!getdata) {
        navigate('/login');
        return;
    }else{
      //lấy token từ data
      const accessToken = getdata.token;
      // config để gửi token qua API
      let config ={
        headers:{
          'Authorization': 'Bearer ' + accessToken,
          'Content-Type' :'application/x-www-form-urlencoded',
          'Accept': 'application/json'
      }
      }
     
      const formData = new FormData();
      formData.append("blog_id",idBlog);
      formData.append("user_id",getdata.Auth.id);
      formData.append("rate",newRating);
      axios.post(`http://localhost/laravel8/laravel8/public/api/blog/rate/`+idBlog, formData, config)
      .then((response)=>{
        console.log(response)
        // //cập nhật lại sau khi đánh giá
        // setRating(newRating)
        fetchRatings()
      })
      .catch((error) => {
        console.error("Lỗi khi gửi bình luận:", error);
      });
    }
    }
    function fetchRatings(){
        axios.get(`http://localhost/laravel8/laravel8/public/api/blog/rate/`+idBlog)
        .then((response)=>{
          console.log(response)
          const rates = Object.values(response.data.data);
          if(rates.length > 0){
          let total = 0;
          for(let i = 0 ; i < rates.length ; i++){
            total += rates[i].rate;
          }
          console.log(total)
          const avg = total/rates.length;
          console.log(avg)
          setRating(avg)
          setVoteCount(rates.length)
        }
        })
      .catch(error=> console.log(error))
      }

      useEffect(() => {
        fetchRatings();
      }, []);
    return(
        <div className="rating-area">
        <ul className="ratings">
          <li className="rate-this">Rate this item:</li>
          <StarRatings
            rating={rating}
            starRatedColor="yellow"
            changeRating={changeRating}
            numberOfStars={6}
            name='rating'
          />
          <li className="color">({vote} votes)</li>
        </ul>
        <ul className="tag">
          <li>TAG:</li>
          {/* thẻ href để không là thiếu giá trị=>mực định nó là true nên lỗi 
          sửa href='#' hoặc link*/}
          <li><a className="color" href='#'>Pink <span>/</span></a></li>
          <li><a className="color" href='#'>T-Shirt <span>/</span></a></li>
          <li><a className="color" href='#'>Girls</a></li>
        </ul>
      </div>
    );

}
export default Rate;