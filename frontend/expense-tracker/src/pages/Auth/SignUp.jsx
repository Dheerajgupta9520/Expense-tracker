import React, { useState } from "react";
import AuthLayout from "../../components/layouts/AuthLayout";
import { Link, useNavigate } from "react-router-dom";
import Input from "../../components/Inputs/Input";
import { validateEmail } from "../../utils/helper";
import ProfilePhotoSelector from "../../components/Inputs/ProfilePhotoSelector";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import uploadImage from "../../utils/uplaodimage";
import { UserContext } from "../../context/userContext";

function SignUp() {
  const [profilePic, setProfilePic] = useState(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const {updateUser} = React.useContext(UserContext);

  const Navigate = useNavigate();

  //handle signup from submit

  const handlesignup = async (e) => {
    e.preventDefault();

    let profileImageUrl = "";

    if(!fullName){
      setError("Please enter your full name.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password) {
      setError("Please enter a password.");
      return;
    }

    setError("");

    //Signup API Call logic goes here
    try{

      // Upload profile picture if selected
      if(profilePic){
        const imgUploadRes = await uploadImage(profilePic);
        profileImageUrl = imgUploadRes.imageUrl || "";
      }
      console.log(API_PATHS.AUTH.REGISTER)

      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER,{
        fullName,
        email,
        password,
        profileImageUrl
      })
      
      const {token,user} = response.data;

      if(token){
        localStorage.setItem("accessToken",token);
        updateUser(user);
        Navigate("/dashboard");
      }

    } catch(err){
      if (err.response && err.response.data.message) {
        setError(err.response.data.message);

      }else {
        setError("Something went wrong. Please try again.");
      }
    
    }
  };

  return (
    <AuthLayout>
      <div className="lg:w-[99%] h-auto md:h-[95%] mt-10 md:mt-10 flex flex-col justify-center">
        <h3 className="text-xl font-semibold text-black">Create An Account</h3>
        <p className="text-xs text-slate-700 mt-[5px] mb-3">
          Join us Today by entering your details below
        </p>
        <form onSubmit={handlesignup}>
          <ProfilePhotoSelector image={profilePic} setImage={setProfilePic} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
            <Input
              value={fullName}
              onchange={({ target }) => setFullName(target.value)}
              label="Full Name"
              type="text"
              placeholder="Dheeraj Gupta"
            />
            <Input
              value={email}
              onchange={({ target }) => setEmail(target.value)}
              label="Email"
              type="text"
              placeholder="baby@example.com"
            />
            <div className=" col-span-2">
              <Input
                value={password}
                onchange={({ target }) => setPassword(target.value)}
                label="Password"
                type="password"
                placeholder="Min 8 characters"
              />
            </div>
          </div>
          {error && <p className="text-red-600 text-sm pb-2.5">{error}</p>}

          <button className="btn-primary cursor-pointer" type="submit">
            Sign Up
          </button>

          <p className="text-[13px] text-slate-800 mt-2">
            Do you already have an account?{""}
            <Link to="/login" className="text-primary font-medium underline">
              {" "}
              Log In
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
}

export default SignUp;
