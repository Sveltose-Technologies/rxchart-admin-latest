// import { Container, Row, Col, Button, Input, Alert, Spinner } from "reactstrap";
// import React from "react";
// import AgoraUIKit from "agora-react-uikit";
// // import axiosConfig from "../../axiosConfig";
// import swal from "sweetalert";

// class userVideoCall extends React.Component {
//   constructor(props) {
//     super(props);
//     this.countRef = React.createRef();
//     this.apicall = React.createRef();

//     this.state = {
//       setTimer: 0,
//       Loader: false,
//       setIsPaused: false,
//       hours: 0,
//       minutes: 0,
//       seconds: 0,
//       stream: null,
//       changeView: false,
//       videocall: true,
//       userid: "",
//       astroid: "",
//       mobile: "",
//       userData: {},
//       data: [],
//       setVideoCall: false,
//       toggle: true,
//       userVideocalltoken: "",
//     };
//   }

//   formatTime = (timer) => {
//     const getSeconds = `0${timer % 60}`.slice(-2);
//     const minutes = `${Math.floor(timer / 60)}`;
//     const getMinutes = `0${minutes % 60}`.slice(-2);
//     const getHours = `0${Math.floor(timer / 3600)}`.slice(-2);
//     return `${getHours} : ${getMinutes} : ${getSeconds}`;
//   };

//   handlestartinterval = () => {
//     this.apicall.current = setInterval(() => {
//       // Fetchuserdetail();

//       // let userId = JSON.parse(localStorage.getItem("user_id"));
//       // let astroId = localStorage.getItem("videoCallAstro_id");
//       sessionStorage.setItem("typeofcall", "videocall");

//       // let payload = {
//       //   userId: userId,
//       //   astroId: astroId,
//       // };
//       // axiosConfig
//       //   .post(`/user/deductChatBalance`, payload)
//       //   .then((res) => {
//       //     console.log("callduration", res);
//       //     if (res.status === 203) {
//       //       console.log("callduration", res.status === 203);
//       clearInterval(this.countRef.current);
//       clearInterval(this.apicall.current);
//       this.setState({ setIsPaused: false });
//       this.setState({ setVideoCall: false });
//       swal(
//         "Low Balance",
//         "Your Balance is getting low As per minimum charge of this Doctor",
//         {
//           buttons: {
//             catch: { text: "Cancel ", value: "catch" },
//             // recharge: { text: "Recharge NOW ", value: "Recharge" },
//           },
//         }
//       ).then((value) => {
//         switch (value) {
//           case "catch":
//             // this.props.history.push("/");
//             break;
//           case "Recharge":
//             swal("move to recharge ");
//             break;
//           default:
//         }
//       });
//       //     }
//       //     // for low balance
//       //     if (res.status === 404) {
//       //       console.log("callduration", res.status === 404);
//       //       clearInterval(this.countRef.current);
//       //       clearInterval(this.apicall.current);
//       //       this.setState({ setIsPaused: false });
//       //       this.setState({ setVideoCall: false });
//       //     }
//       //     // move to another page no balance
//       //   })
//       //   .catch((err) => {
//       //     console.log(err.response.data.message);
//       //   });
//     }, 60000);
//   };

//   handleStart = () => {
//     this.setState({ setIsPaused: true });
//     setInterval(() => {
//       this.setState({ setTimer: this.state.setTimer + 1 });
//     }, 1000);
//   };

//   handlePause = () => {
//     clearInterval(this.countRef.current);
//     clearInterval(this.apicall.current);
//     this.setState({ setIsPaused: false });
//   };

//   componentDidMount() {
//     const userchannel_name = localStorage.getItem("userchannel_name");
//     this.setState({ userchannelname: "demo" });
//     // const usertoken_for_videocall = localStorage.getItem(
//     //   "usertoken_for_videocall"
//     // );
//     this.setState({ usertoken: userchannel_name });
//     // const userid = "001user";
//     // const callingastro_id = "001Calling";
//     // api for token generation
//     // const payload = {
//     //   userAccount: userid,
//     //   astroAccount: callingastro_id,
//     // };
//     // axiosConfig
//     //   .post(`/user/userVideoCall`, payload)
//     //   .then((res) => {
//     //     console.log(object)
//     //     this.setState({ userVideocalltoken: res?.data?.userAccount });
//     //     localStorage.setItem("usertoken_for_videocall", res?.data?.userAccount);
//     //     localStorage.setItem("userchannel_name", res?.data?.channelName);
//     this.setState({ changeView: true });
//     this.setState({ setVideoCall: true });
//     //   })
//     //   .catch((err) => {
//     //     console.log(err);
//     //   });

//     // axiosConfig
//     //   .get(`/user/viewoneuser/${userid}`)
//     //   .then((response) => {
//     //     console.log("videocal", response);
//     //     this.setState({ mobile: response.data.data.mobile });
//     //     this.setState({ userData: response.data.data });
//     //   })
//     //   .catch((error) => {
//     //     console.log(error);
//     //   });
//   }

//   //   changeHandler = (e) => {
//   //     this.setState({ [e.target.name]: e.target.value });
//   //   };

//   rtcProps = {
//     // Pass your App ID here.
//     appId: "61a94c26a48147f4b61c2cd32be384f0",
//     // Set the channel name.

//     channel: "demo",
//     // Pass your temp token here.
//     token: null,

//     // Set the user ID.
//     // uid: 1,
//     // Set the user role
//     // role: "",
//     // layout:"",
//   };
//   // callbacks = {
//   //   EndCall: () => this.setState({ videocall: false }),
//   // };
//   callbacks = {
//     ["user-joined"]: (user) => {
//       if (user) {
//         this.handleStart();
//         // this.handlestartinterval();
//         // this.setState({ Loader: false });
//         swal("Doctor Joined");
//       }
//     },

//     ["user-left"]: (user) => {
//       if (user) {
//         swal("Doctor leave the Videocall");
//         sessionStorage.setItem("typeofcall", "Videocall");
//         this.handlePause();
//         clearInterval(this.apicall.current);
//         // let userid = localStorage.getItem("user_id");
//         // const astroId = localStorage.getItem("astroId");
//         // let value = {
//         //   userId: userid,
//         //   astroId: astroId,
//         // };
//         // axiosConfig
//         //   .post(`/user/changeStatus`, value)
//         //   .then((res) => {
//         //     console.log(res.data);
//         //     this.props.history.push("/astrorating");
//         //   })
//         //   .catch((err) => {
//         //     console.log(err.response);
//         //   });
//       }
//     },
//     EndCall: () => {
//       this.setState({ videocall: false });
//       // this.setState({ setVideoCall: false });
//       this.handlePause();
//       clearInterval(this.apicall.current);
//       swal("Doctor leave the Videocall");
//       setTimeout(() => {
//         this.props.history.push("/");
//       }, 1000);
//       // sessionStorage.setItem("typeofcall", "Videocall");
//       // let userid = localStorage.getItem("user_id");

//       // const astroId = localStorage.getItem("astroId");
//       // let value = {
//       //   userId: userid,
//       //   astroId: astroId,
//       // };
//       // axiosConfig
//       //   .post(`/user/changeStatus`, value)
//       //   .then((res) => {
//       //     console.log(res.data);
//       //     this.props.history.push("/astrorating");
//       //   })
//       //   .catch((err) => {
//       //     console.log(err.response);
//       //   });
//     },
//   };

//   render() {
//     return (
//       <>
//         {this.state.Loader ? (
//           <>
//             <div className="d-flex justify-content-center">
//               <h2 className="mt-5">Wait Till Patient Joins Room...</h2>
//             </div>
//           </>
//         ) : null}

//         <>
//           {this.state.changeView === true ? (
//             <>
//               <section>
//                 {this.state.setVideoCall === true ? (
//                   <>
//                     <Row>
//                       <Col className="d-flex justify-content-center">
//                         <p>
//                           {this.state.Loader ? null : (
//                             <>
//                               {/* <button>Join Video Call</button> */}
//                               {this.formatTime(this.state.setTimer)}
//                             </>
//                           )}
//                         </p>
//                       </Col>
//                     </Row>
//                     {this.state.videocall && (
//                       <div
//                         style={{
//                           display: "flex",
//                           width: "80vw",
//                           // width: "100vw",
//                           height: "80vh",
//                         }}
//                       >
//                         <AgoraUIKit
//                           rtcProps={this.rtcProps}
//                           callbacks={this.callbacks}
//                         />
//                       </div>
//                     )}
//                   </>
//                 ) : (
//                   <>
//                     {" "}
//                     <div>
//                       Thank you for being our valued customer.<br></br> We are
//                       so grateful and hope we met your expectations.{" "}
//                     </div>
//                   </>
//                 )}
//               </section>
//             </>
//           ) : null}
//         </>
//       </>
//     );
//   }
// }
// export default userVideoCall;



import { Container, Row, Col, Button, Input, Alert, Spinner } from "reactstrap";
import React, { useState, useEffect, useRef } from "react";
import AgoraUIKit from "agora-react-uikit";
import swal from "sweetalert";

const UserVideoCall = () => {
  const countRef = useRef();
  const apicall = useRef();

  const [setTimer, setSetTimer] = useState(0);
  const [Loader, setLoader] = useState(false);
  const [setIsPaused, setSetIsPaused] = useState(false);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [stream, setStream] = useState(null);
  const [changeView, setChangeView] = useState(false);
  const [videocall, setVideocall] = useState(true);
  const [userid, setUserid] = useState("");
  const [astroid, setAstroid] = useState("");
  const [mobile, setMobile] = useState("");
  const [userData, setUserData] = useState({});
  const [data, setData] = useState([]);
  const [setVideoCall, setSetVideoCall] = useState(false);
  const [toggle, setToggle] = useState(true);
  const [userVideocalltoken, setUserVideocalltoken] = useState("");

  const formatTime = (timer) => {
    const getSeconds = `0${timer % 60}`.slice(-2);
    const minutes = `${Math.floor(timer / 60)}`;
    const getMinutes = `0${minutes % 60}`.slice(-2);
    const getHours = `0${Math.floor(timer / 3600)}`.slice(-2);
    return `${getHours} : ${getMinutes} : ${getSeconds}`;
  };

  const handlestartinterval = () => {
    apicall.current = setInterval(() => {
      sessionStorage.setItem("typeofcall", "videocall");

      // You can uncomment and adjust the axios call if needed.
      // axiosConfig
      //   .post(`/user/deductChatBalance`, payload)
      //   .then((res) => {
      //     if (res.status === 203) {
      clearInterval(countRef.current);
      clearInterval(apicall.current);
      setSetIsPaused(false);
      setSetVideoCall(false);
      swal(
        "Low Balance",
        "Your Balance is getting low As per minimum charge of this Doctor",
        {
          buttons: {
            catch: { text: "Cancel ", value: "catch" },
          },
        }
      ).then((value) => {
        switch (value) {
          case "catch":
            break;
          case "Recharge":
            swal("move to recharge ");
            break;
          default:
        }
      });
      //     }
      //     if (res.status === 404) {
      //       clearInterval(countRef.current);
      //       clearInterval(apicall.current);
      //       setSetIsPaused(false);
      //       setSetVideoCall(false);
      //     }
      //   })
      //   .catch((err) => {
      //     console.log(err.response.data.message);
      //   });
    }, 60000);
  };

  const handleStart = () => {
    setSetIsPaused(true);
    setInterval(() => {
      setSetTimer((prevTimer) => prevTimer + 1);
    }, 1000);
  };

  const handlePause = () => {
    clearInterval(countRef.current);
    clearInterval(apicall.current);
    setSetIsPaused(false);
  };

  useEffect(() => {
    const userchannel_name = localStorage.getItem("userchannel_name");
    setUserid(userchannel_name);
    setUserVideocalltoken(userchannel_name);
    setChangeView(true);
    setSetVideoCall(true);
  }, []);

  const rtcProps = {
    appId: "61a94c26a48147f4b61c2cd32be384f0",
    channel: "demo",
    token: null,
  };

  const callbacks = {
    ["user-joined"]: (user) => {
      if (user) {
        handleStart();
      }
    },

    ["user-left"]: (user) => {
      if (user) {
        swal("Doctor left the VideoCall");
        sessionStorage.setItem("typeofcall", "Videocall");
        handlePause();
        clearInterval(apicall.current);
      }
    },

    EndCall: () => {
      setVideocall(false);
      handlePause();
      clearInterval(apicall.current);
      swal("Doctor left the VideoCall");
      setTimeout(() => {
        window.location.href = "/";
      }, 1000);
    },
  };

  return (
    <>
      {Loader && (
        <div className="d-flex justify-content-center">
          <h2 className="mt-5">Wait Till Patient Joins Room...</h2>
        </div>
      )}

      {changeView && (
        <section>
          {setVideoCall && (
            <>
              <Row>
                <Col className="d-flex justify-content-center">
                  <p>
                    {!Loader && <>{formatTime(setTimer)}</>}
                  </p>
                </Col>
              </Row>
              {videocall && (
                <div
                  style={{
                    display: "flex",
                    width: "80vw",
                    height: "80vh",
                  }}
                >
                  <AgoraUIKit rtcProps={rtcProps} callbacks={callbacks} />
                </div>
              )}
            </>
          )}
        </section>
      )}
    </>
  );
};

export default UserVideoCall;
