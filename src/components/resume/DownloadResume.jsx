"use client";

import { PDFDownloadLink } from "@react-pdf/renderer";
import ResumePDF from "./ResumePDF";



const DownloadResume = () => {

  return (

    <PDFDownloadLink

      document={<ResumePDF />}

      fileName="Mahdi_Hasan_Resume.pdf"

      className="
      px-6
      py-3
      rounded-2xl

      btn-gradient

      text-white
      font-medium
      "

    >

      {({ loading }) =>
        loading ? "Generating..." : "Download Resume"
      }

    </PDFDownloadLink>

  );

};

export default DownloadResume;