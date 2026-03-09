const Template2 = ({ data }) => {
    return (
        <div className="template2">
            <div className="card">
                {data.photo && <img src={data.photo} width="120" />}

                <h3>{data.name}</h3>
                <p>Age: {data.age}</p>
                <p>Height: {data.height}</p>
                <p>Education: {data.education}</p>
                <p>Job: {data.occupation}</p>
                <p>Rashi: {data.rashi}</p>
            </div>
        </div>
    );
};

export default Template2;