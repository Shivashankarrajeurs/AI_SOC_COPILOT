import { useState } from "react";
import api from "../../api/axios";

function UploadModal({ show, onClose,onUploadSuccess}) {

    const [selectedFile, setSelectedFile] = useState(null);
    const [loading,setLoading]=useState(false);
    if (!show) return null;

    const handleUpload = async () => {

    if (!selectedFile) {

        alert("Please choose a file.");

        return;

    }

    const formData = new FormData();

    formData.append(
        "logFile",
        selectedFile
    );

    try {

        setLoading(true);

        const response =
            await api.post(
                "/report/upload",
                formData
            );

        alert(response.data.message);
        onUploadSuccess();

        onClose();

    } catch (error) {

        alert(
            error.response?.data?.message ||
            "Upload Failed"
        );

    } finally {

        setLoading(false);

    }

};

    return (

        <div
            className="modal d-block"
            style={{ backgroundColor: "rgba(0,0,0,.5)" }}
        >

            <div className="modal-dialog">

                <div className="modal-content">

                    <div className="modal-header">

                        <h5 className="modal-title">

                            Upload Security Report

                        </h5>

                        <button
                            className="btn-close"
                            onClick={onClose}
                        />

                    </div>

                    <div className="modal-body">
                        <label className="form-label" htmlFor="report-upload">
                            Report file
                        </label>

                        <input
                            id="report-upload"
                            type="file"
                            className="form-control"
                            accept=".log,.txt,.csv,.json,.pdf"
                            onChange={(e) =>
                                setSelectedFile(
                                    e.target.files[0]
                                )
                            }
                        />

                        {

                            selectedFile && (

                                <div className="mt-3 text-muted">

                                    Selected:

                                    <strong>

                                        {" "}

                                        {selectedFile.name}

                                    </strong>

                                </div>

                            )

                        }

                    </div>

                    <div className="modal-footer">

                        <button
                            className="btn btn-secondary"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                className="btn btn-primary"
            disabled={loading}
             onClick={handleUpload}
            >

       {

        loading
 
        ?

           "Uploading..."

           :

             "Upload"

           }

     </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default UploadModal;
