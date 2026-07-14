import { useContext, useMemo, useState } from "react";
import { AddressContext } from "../context/AddressContext";
import "./Address.css";

function Address() {
  const {
    addresses,
    addAddress,
    deleteAddress,
    setDefaultAddress,
  } = useContext(AddressContext);

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    college: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [otpCode, setOtpCode] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [validationMessage, setValidationMessage] = useState("");
  const [pincodeVerified, setPincodeVerified] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });

    if (name === "pincode" && value.length === 6) {
      const knownPincodes = {
        "462001": { city: "Bhopal", state: "Madhya Pradesh" },
        "110001": { city: "New Delhi", state: "Delhi" },
        "560001": { city: "Bengaluru", state: "Karnataka" },
      };
      const match = knownPincodes[value];
      if (match) {
        setForm((current) => ({ ...current, city: match.city, state: match.state }));
        setPincodeVerified(true);
        setValidationMessage(`Verified location: ${match.city}, ${match.state}`);
      } else {
        setPincodeVerified(false);
        setValidationMessage("Pincode not recognized. Please verify the delivery area.");
      }
    }
  };

  const handleSendOtp = () => {
    if (!/^[0-9]{10}$/.test(form.phone)) {
      setValidationMessage("Enter a valid 10-digit mobile number.");
      return;
    }
    setOtpVerified(false);
    setValidationMessage("OTP sent to your mobile number. Use 123456 for demo verification.");
  };

  const handleVerifyOtp = () => {
    if (otpCode === "123456") {
      setOtpVerified(true);
      setValidationMessage("Mobile number verified successfully.");
    } else {
      setValidationMessage("Invalid OTP. Please use 123456 for demo verification.");
    }
  };

  const pincodeStatus = useMemo(() => {
    if (!form.pincode) return "Awaiting pincode";
    if (form.pincode.length !== 6) return "Enter 6-digit pincode";
    return pincodeVerified ? "Verified" : "Checking";
  }, [form.pincode, pincodeVerified]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!otpVerified) {
      setValidationMessage("Please verify your mobile number before saving the address.");
      return;
    }

    addAddress(form);

    setForm({
      fullName: "",
      phone: "",
      college: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
    });
    setOtpCode("");
    setOtpVerified(false);
    setPincodeVerified(false);
    setValidationMessage("");
  };

  return (
    <div className="address-page">

      <h1>Saved Addresses</h1>

      <form className="address-form" onSubmit={handleSubmit}>

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={form.fullName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <div className="otp-box">
          <button type="button" onClick={handleSendOtp}>Send OTP</button>
          <input
            type="text"
            name="otp"
            placeholder="Enter OTP"
            value={otpCode}
            onChange={(e) => setOtpCode(e.target.value)}
          />
          <button type="button" onClick={handleVerifyOtp}>Verify</button>
        </div>
        {otpVerified ? <p className="status-pill verified">✓ Verified mobile number</p> : <p className="status-pill">OTP-based verification required</p>}

        <input
          type="text"
          name="college"
          placeholder="College Name"
          value={form.college}
          onChange={handleChange}
        />

        <textarea
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="state"
          placeholder="State"
          value={form.state}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="pincode"
          placeholder="Pincode"
          value={form.pincode}
          onChange={handleChange}
          required
        />
        <p className={`status-pill ${pincodeVerified ? "verified" : ""}`}>{pincodeStatus}</p>
        {validationMessage ? <p className="status-pill info">{validationMessage}</p> : null}

        <button type="submit">
          Save Address
        </button>

      </form>

      <div className="address-list">

        {addresses.length === 0 ? (
          <h3>No Address Saved</h3>
        ) : (
          addresses.map((item) => (
            <div className="address-card" key={item.id}>

              {item.isDefault && (
                <span className="default-badge">
                  Default
                </span>
              )}

              <h3>{item.fullName}</h3>

              <p>{item.phone}</p>

              <p>{item.college}</p>

              <p>{item.address}</p>

              <p>
                {item.city}, {item.state}
              </p>

              <p>{item.pincode}</p>

              <div className="address-buttons">

                <button
                  onClick={() => setDefaultAddress(item.id)}
                >
                  Set Default
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteAddress(item.id)}
                >
                  Delete
                </button>

              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default Address;