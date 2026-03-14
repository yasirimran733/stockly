import React from "react"

function FormModal({ onClose, children }) {


  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <button onClick={onClose}>Close</button>

         {children}

      </div>
    </div>
  )
}

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
}

const modalStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "8px",
  width: "600px",
}

export default FormModal