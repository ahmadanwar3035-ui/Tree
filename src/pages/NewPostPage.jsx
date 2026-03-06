import { useState } from "react";
import Avator from "../Component/PostPage/avator";
import Comments from "../Component/PostPage/commentes";
import Review from "../Component/PostPage/Review";
import Header from "../Component/PostPage/Header";
import HeaderNew from "../Component/PostPage/HeaderNew";

import center1 from "../images/center-imo.png";
import center2 from "../images/timeline.png";
import imgscro4 from "../images/avatar.png";
import down from "../images/arrow-down.png";
import top from "../images/arrow-top.png";

import plusCricle2 from "../images/img-video.png";
import plusCricle3 from "../images/video.png";
import plusCricle4 from "../images/wifi.png";
import plusCricle5 from "../images/audio.png";
import plusCricle6 from "../images/carousel 1.png";
import plusCricle7 from "../images/folder.png";
import plusCricle8 from "../images/Camera.png";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { Button, Modal } from "react-bootstrap";
// import Button from "react-bootstrap/Button";
// import Modal from "react-bootstrap/Modal";

function NewPostPage() {
  const [showComment, setShowComment] = useState(false);
  const [showModal, setShowModal] = useState(true);

  const handleShowComment = () => {
    // console.log('helloe show comment')
    setShowComment(!showComment);
    if (!showComment) {
      toast.success("Open All Comment Successfully!");
    }
  };
  const [show, setShow] = useState(true);
  // const handleOpenModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

  return (
    <>
      <ToastContainer />

      <section className="background-img">
        <Avator />

        <div className="container">
          <div className="row">
            {!showComment && <HeaderNew />}

            {/* Avatar Section */}
            {/* <div className="col-2">
              <div className="inner-main-avator">
                <img src={imgscro4} className="img-avator-sty" alt="avatar" />
                <h1 className="loearm-text">@leonserra</h1>
              </div>
            </div> */}

            {/* Center Content */}
            <div className={!showComment ? "col-6" : "col-6"}>
              {showComment && <Header />}
              <div className="d-flex flex-column gap-3">
                <img src={center1} className="center-flex" alt="center" />
                <img src={center2} className="break-progross" alt="timeline" />
              </div>
            </div>

            {/* Right Panel */}
            <div className={!showComment ? "col-6" : "col-6"}>
              {showComment && <Review handleShowComment={handleShowComment} />}
              <Comments handleShowComment={handleShowComment} />
            </div>
          </div>
        </div>

        {/* Top / Down Arrows */}
        <div className="main-top">
          <div className="top-drown">
            <img src={top} className="inner-down" alt="top" />
          </div>
          <div className="top-drown">
            <img src={down} className="inner-down" alt="down" />
          </div>
        </div>

        {/* Open Modal Button */}
        {/* Modal */}
        <Modal
          show={showModal}
          onHide={handleCloseModal}
          centered
          className="create-modal"
        >
          <Modal.Body>
            <div className="create-wrapper">
              <h2 className="create-title">Create</h2>

              <div className="create-grid">
                <div className="create-item">
                  <div className="icon-box">
                    <img src={plusCricle2} alt="" />
                  </div>
                  <span>Image</span>
                </div>

                <div className="create-item">
                  <div className="icon-box">
                    <img src={plusCricle3} alt="" />
                  </div>
                  <span>Video</span>
                </div>

                <div className="create-item">
                  <div className="icon-box">
                    <img src={plusCricle4} alt="" />
                  </div>
                  <span>Writing</span>
                </div>

                <div className="create-item">
                  <div className="icon-box">
                    <img src={plusCricle5} alt="" />
                  </div>
                  <span>Audio</span>
                </div>

                <div className="create-item">
                  <div className="icon-box">
                    <img src={plusCricle6} alt="" />
                  </div>
                  <span>Carousel</span>
                </div>

                <div className="create-item">
                  <div className="icon-box">
                    <img src={plusCricle7} alt="" />
                  </div>
                  <span>Project</span>
                </div>
              </div>

              <button className="camera-button">
                <img src={plusCricle8} alt="" />
                Open Camera
              </button>
            </div>
          </Modal.Body>
        </Modal>
      </section>
    </>
  );
}

export default NewPostPage;
