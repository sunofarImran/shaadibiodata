const Template1 = ({ data }) => {
    return (
        <div className="template1">
            <h3>Biodata</h3>

            {data.photo && <img src={data.photo} width="120" />}

            <p><b>Name:</b> {data.name}</p>
            <p><b>Age:</b> {data.age}</p>
            <p><b>Height:</b> {data.height}</p>
            <p><b>Religion:</b> {data.religion}</p>

            <p><b>Father:</b> {data.fatherName}</p>
            <p><b>Mother:</b> {data.motherName}</p>

            <p><b>Education:</b> {data.education}</p>
            <p><b>Occupation:</b> {data.occupation}</p>

            <p><b>Rashi:</b> {data.rashi}</p>
        </div>
    );
};

export default Template1;