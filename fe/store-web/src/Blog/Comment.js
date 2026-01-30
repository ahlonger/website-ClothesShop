import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Comment(props) {
    const [comment, setComment] = useState("");
    const navigate = useNavigate();
    const { idBlog,idReply, setIdReply } = props
    
    const hasInput = (e) => {
        const value = e.target.value;
        setComment(value)
    }
    function handleSubmit(e) {
        e.preventDefault();
    // Lấy dữ liệu đăng ký từ localStorage
    const getdata = JSON.parse(localStorage.getItem("save"));
    // console.log(getdata);
    if (!getdata) {
        navigate('/login');
        return;
    }

  
    // lấy token từ getdata
    const accessToken = getdata.token;
    // config để gửi token qua API
    let config = {
        headers:{
            'Authorization': 'Bearer ' + accessToken,
            'Content-Type' :'application/x-www-form-urlencoded',
            'Accept': 'application/json'
        }
    }
  
        // kiểm tra comment đã nhập chưa
        if (comment ) {
      const formData = new FormData();
      formData.append("id_blog", idBlog);
      formData.append("id_user", getdata.Auth.id);
      formData.append("id_comment", idReply); // sử dụng idReply
      formData.append("comment", comment);
      formData.append("image_user", getdata.Auth.avatar);
      formData.append("name_user", getdata.Auth.name);
  
      axios.post(`http://localhost/laravel8/laravel8/public/api/blog/comment/${idBlog}`, formData, config)
        .then((response) => {
          console.log(response)
          props.getCmt(response.data.data); 
          setComment("");
          setIdReply(0); // reset sau khi gửi
        })
        .catch((error) => {
          console.error("Lỗi khi gửi bình luận:", error);
        });
    }else{
        alert("hay nhap binh luan")
        return;
    }
    }
    return (
        <div className="replay-box">
        <div className="row">
        <div>
        <h2>Leave a replay</h2>
        <form id="comment" encType="multipart/form-data" method="POST"onSubmit={handleSubmit}>
          <input type="hidden" name="_token" defaultValue="XGAvTT7kN1xK6tNreWPxzHy73bMVoZkcwomO2YY4" />                                 {/* <div class="blank-arrow">
                                        <label>Your Name</label>
                                    </div>
                                    <span>*</span>
                                    <input id="name_user" name="name_user" type="text" placeholder="write your name..."> */}
          {/* <div className="blank-arrow">
                                        <label>Email Address</label>
                                    </div>
                                    <span>*</span>
                                    <input type="email" placeholder="your email address..."> */}
          {/* <div className="blank-arrow">
                                        <label>Web Site</label>
                                    </div>
                                    <input type="email" placeholder="current city..."> */}
          <div className="blank-arrow">
            <label>Your Comment</label>
          </div>
          <span>*</span>
          <textarea id="comment" name="comment" rows={11} value={comment}  onChange={hasInput}/>
          <input type="hidden" id="id_comment" name="id_comment" value={0} />
          <button id="submit_form" type="submit" className=" btn btn-primary" fdprocessedid="v8wqdk">post comment</button>
        </form>
      </div>
      </div>
    </div>
    );
}
  export default Comment;