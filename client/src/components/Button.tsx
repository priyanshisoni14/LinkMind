import React from "react";

interface ButtonProps{
  variant: "primary" | "secondary",
  size: "sm" | "lg",
  text: string,
  startIcon?: React.ReactElement,
  endIcon?: React.ReactElement,
  onClick?: ()=> void
} 

const variantStyle = {
  "primary": "bg-pink-700 text-white hover:bg-pink-600 cursor-pointer",
  "secondary": "bg-pink-200 text-pink-700 hover:bg-pink-400 cursor-pointer"
}

const variantSize ={
  "sm": "px-3 py-2",
  "lg": "px-5 py-2"
}

const defaultStyle = "flex gap-2 rounded-lg text-lg items-center justify-center text-xl"

const ButtonUi = (props: ButtonProps) => {
  return <button  onClick={props.onClick}
  className={`${variantStyle[props.variant]} ${variantSize[props.size]} ${defaultStyle}`}>
    {props.startIcon ? props.startIcon : null} 
    {props.text}
    {props.endIcon ? props.endIcon: null}
  </button>
};

export default ButtonUi;