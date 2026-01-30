import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
function ListComment(props){
    const { comment, setIdReply, idReply } = props;

       // Hàm format thời gian
   function formatTime(isoString) {
    // Chuyển đổi chuỗi thời gian ISO thành một đối tượng Date
    const date = new Date(isoString);
    
    const options = { 
      // hiển thị giờ
        hour: "numeric",
      // hiển thị phút với 2 chữ số 
        minute: "2-digit", 
      // dùng định dạng AM/PM thay 24h
        hour12: true, 
      // hiển thị ngắn gọn  VD:Apr thay vì April
        month: "short", 
        day: "numeric", 
        year: "numeric" 
    };
    return date.toLocaleString("en-US", options);
    }


    const renderData = () => {
        const commentParent = comment.filter(c => c.id_comment == 0);
        const commentChild = comment.filter(c => c.id_comment != 0);
      
        //  Return cha 
        return commentParent.map((parent, key) => (
          <li className="media" key={key}>
            <a className="pull-left" href="#">
              <img className="media-object" style={{ width: '100px' }}
                src={`http://localhost/laravel8/laravel8/public/upload/user/avatar/` + parent.image_user} />
            </a>
            <div className="media-body">
              <ul className="sinlge-post-meta">
                <li><i className="fa fa-user" />{parent.name_user}</li>
                <li><i className="fa fa-clock-o" /> {formatTime(parent.created_at)}</li>
              </ul>
              <p>{parent.comment}</p>
              <a className="btn btn-primary" href="#comment" onClick={() => setIdReply(parent.id)}>
                <i className="fa fa-reply" /> Reply
              </a>
              <span>{parent.id}</span>
            </div>
            <ul className="children-comment">
            {renderChildren(parent.id)}
            </ul>
            {/* Gọi hàm renderChildren để hiện comment con */}       
          </li>
           
        ));
        //  Hàm con để hiển thị comment con
        function renderChildren(parentId) {
          return commentChild.filter(c => c.id_comment == parentId)
            .map((child, key) => (
              <li className="media second-media" key={key}>
                <a className="pull-left" href="#">
                  <img className="media-object" style={{ width: '100px' }}
                    src={`http://localhost/laravel8/laravel8/public/upload/user/avatar/` + child.image_user} />
                </a>
                <div className="media-body">
                  <ul className="sinlge-post-meta">
                    <li><i className="fa fa-user" />{child.name_user}</li>
                    <li><i className="fa fa-clock-o" /> {formatTime(child.created_at)}</li>
                  </ul>
                  <p>{child.comment}</p>
                  <a className="btn btn-primary" href="#comment" onClick={() => setIdReply(child.id)}>
                    <i className="fa fa-reply" /> Reply
                  </a>
                  <span>{child.id}</span>
                </div>
              </li>
            ));
        }
      };
      

    return (
        <div className="response-area">
            <h2>{comment.length} RESPONSES</h2>
            <ul className="media-list">
                {renderData()}
            </ul>               
        </div>
    );
}
export default ListComment;