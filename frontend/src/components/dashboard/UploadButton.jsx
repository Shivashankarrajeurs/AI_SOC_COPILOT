function UploadButton({ onClick }) {

    return (

        <button
            className="btn btn-primary floating-upload"
            onClick={onClick}
        >
            Upload Report
        </button>

    );

}

export default UploadButton;
