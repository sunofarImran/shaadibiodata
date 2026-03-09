import React from "react";

const BiodataForm = ({ formData, setFormData }) => {
    const calculateAge = (dob) => {
        const birthDate = new Date(dob);
        const diff = Date.now() - birthDate.getTime();
        const ageDate = new Date(diff);
        return Math.abs(ageDate.getUTCFullYear() - 1970);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "dob") {
            setFormData({
                ...formData,
                dob: value,
                age: calculateAge(value),
            });
        } else {
            setFormData({
                ...formData,
                [name]: value,
            });
        }
    };

    const handleImage = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData({
                ...formData,
                photo: URL.createObjectURL(file),
            });
        }
    };

    return (
        <div className="form">
            <h2>Personal Details</h2>

            <input name="name" placeholder="Full Name" onChange={handleChange} />
            <input type="date" name="dob" onChange={handleChange} />
            <input name="age" placeholder="Age" value={formData.age || ""} readOnly />
            <input name="height" placeholder="Height" onChange={handleChange} />
            <input name="religion" placeholder="Religion" onChange={handleChange} />

            <h2>Family Details</h2>

            <input name="fatherName" placeholder="Father Name" onChange={handleChange} />
            <input name="motherName" placeholder="Mother Name" onChange={handleChange} />
            <input name="siblings" placeholder="Siblings" onChange={handleChange} />

            <h2>Education & Profession</h2>

            <input name="education" placeholder="Education" onChange={handleChange} />
            <input name="occupation" placeholder="Occupation" onChange={handleChange} />
            <input name="income" placeholder="Income" onChange={handleChange} />

            <h2>Horoscope (Optional)</h2>

            <input name="rashi" placeholder="Rashi" onChange={handleChange} />
            <input name="nakshatra" placeholder="Nakshatra" onChange={handleChange} />

            <h2>Profile Photo</h2>

            <input type="file" accept="image/*" onChange={handleImage} />

            {formData.photo && (
                <img src={formData.photo} alt="preview" width="120" />
            )}
        </div>
    );
};

export default BiodataForm;