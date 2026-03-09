import Template1 from "./Template1";
import Template2 from "./Template2";

const Preview = ({ formData, template }) => {
    return (
        <div className="preview">
            <h2>Live Preview</h2>

            {template === 1 ? (
                <Template1 data={formData} />
            ) : (
                <Template2 data={formData} />
            )}
        </div>
    );
};

export default Preview;