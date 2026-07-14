function UploadButton({ onClick }) {

    return (

        <button
            className="btn btn-primary"
            onClick={onClick}
        >
            + Upload Report
        </button>

    );

}

export default UploadButton;