
console.log("Xulous is running!");

// ==================================
// PDF OPTIMIZER
// ==================================

const pdfFile = document.getElementById("pdfFile");
const pdfFileName = document.getElementById("pdfFileName");
const compressPdfBtn = document.getElementById("compressPdfBtn");
const pdfStatus = document.getElementById("pdfStatus");

let selectedPdf = null;

pdfFile.addEventListener("change", () => {
    selectedPdf = pdfFile.files[0];

    pdfFileName.textContent = selectedPdf
        ? selectedPdf.name
        : "No file selected.";

    pdfStatus.textContent = "";
});

compressPdfBtn.addEventListener("click", async () => {

    if (!selectedPdf) {
        pdfStatus.textContent = "Please choose a PDF first.";
        return;
    }

    if (!selectedPdf.name.toLowerCase().endsWith(".pdf")) {
        pdfStatus.textContent = "Please select a valid PDF file.";
        return;
    }

    compressPdfBtn.disabled = true;
    pdfStatus.textContent = "Optimizing your PDF...";

    try {

        const bytes = await selectedPdf.arrayBuffer();

        const pdfDoc = await PDFLib.PDFDocument.load(bytes);

        const optimizedPdf = await pdfDoc.save({
            useObjectStreams: true
        });

        const blob = new Blob(
            [optimizedPdf],
            { type: "application/pdf" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "xulous-optimized-" + selectedPdf.name;

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

        const originalSize = selectedPdf.size;
        const newSize = blob.size;

        const formatSize = (size) => {
            return (size / 1024).toFixed(2) + " KB";
        };

        const difference = originalSize - newSize;

        if (difference > 0) {
            pdfStatus.textContent =
                "Finished! Original: " +
                formatSize(originalSize) +
                " | New: " +
                formatSize(newSize) +
                " | Saved: " +
                formatSize(difference);
        } else {
            pdfStatus.textContent =
                "Finished! Original: " +
                formatSize(originalSize) +
                " | New: " +
                formatSize(newSize) +
                ". The optimized file was not smaller.";
        }

    } catch (error) {

        console.error(error);

        pdfStatus.textContent =
            "Unable to process this PDF. It may be encrypted or unsupported.";

    } finally {

        compressPdfBtn.disabled = false;

    }

});


// ==================================
// IMAGE COMPRESSOR
// ==================================

const imageFile = document.getElementById("imageFile");
const imageFileName = document.getElementById("imageFileName");
const imageQuality = document.getElementById("imageQuality");
const qualityValue = document.getElementById("qualityValue");
const imageFormat = document.getElementById("imageFormat");
const compressImageBtn = document.getElementById("compressImageBtn");
const imageStatus = document.getElementById("imageStatus");

let selectedImage = null;

imageFile.addEventListener("change", () => {

    selectedImage = imageFile.files[0];

    imageFileName.textContent = selectedImage
        ? selectedImage.name
        : "No image selected.";

    imageStatus.textContent = "";

});

imageQuality.addEventListener("input", () => {

    qualityValue.textContent = imageQuality.value + "%";

});


compressImageBtn.addEventListener("click", async () => {

    if (!selectedImage) {
        imageStatus.textContent = "Please choose an image first.";
        return;
    }

    if (!selectedImage.type.startsWith("image/")) {
        imageStatus.textContent = "Please select a valid image.";
        return;
    }

    compressImageBtn.disabled = true;
    imageStatus.textContent = "Compressing your image...";

    let imageUrl = null;

    try {

        imageUrl = URL.createObjectURL(selectedImage);

        const image = new Image();

        await new Promise((resolve, reject) => {

            image.onload = resolve;
            image.onerror = reject;

            image.src = imageUrl;

        });

        const canvas = document.createElement("canvas");

        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;

        const context = canvas.getContext("2d");

        const format = imageFormat.value;

        // JPEG and WebP do not support transparency.
        // Use a white background for those formats.

        if (format === "image/jpeg" || format === "image/webp") {
            context.fillStyle = "#ffffff";
            context.fillRect(0, 0, canvas.width, canvas.height);
        }

        context.drawImage(image, 0, 0);

        const quality = Number(imageQuality.value) / 100;

        const blob = await new Promise(resolve => {

            canvas.toBlob(
                resolve,
                format,
                quality
            );

        });

        if (!blob) {
            throw new Error("Image conversion failed.");
        }

        const extension = format.split("/")[1];

        const originalName = selectedImage.name.replace(/\.[^/.]+$/, "");

        const link = document.createElement("a");

        const url = URL.createObjectURL(blob);

        link.href = url;
        link.download = originalName + "-compressed." + extension;

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

        const originalSize = selectedImage.size;
        const newSize = blob.size;

        const formatSize = size => {
            return (size / 1024).toFixed(2) + " KB";
        };

        if (newSize < originalSize) {

            const saved = (
                (originalSize - newSize) / originalSize * 100
            ).toFixed(1);

            imageStatus.textContent =
                "Success! Original: " +
                formatSize(originalSize) +
                " | Compressed: " +
                formatSize(newSize) +
                " | Reduced by " +
                saved +
                "%.";

        } else {

            imageStatus.textContent =
                "Finished! The new image is not smaller. Try another format or quality setting.";

        }

    } catch (error) {

        console.error(error);

        imageStatus.textContent =
            "Something went wrong while compressing the image.";

    } finally {

        if (imageUrl) {
            URL.revokeObjectURL(imageUrl);
        }

        compressImageBtn.disabled = false;

    }

});


// ==================================
// QR CODE GENERATOR
// ==================================

const qrText = document.getElementById("qrText");
const generateQrBtn = document.getElementById("generateQrBtn");
const qrResult = document.getElementById("qrResult");
const downloadQrBtn = document.getElementById("downloadQrBtn");
const qrStatus = document.getElementById("qrStatus");

let qrGenerated = false;


generateQrBtn.addEventListener("click", () => {

    const text = qrText.value.trim();

    if (!text) {

        qrStatus.textContent = "Please enter some text or a link.";

        return;

    }

    if (typeof QRCode === "undefined") {

        qrStatus.textContent =
            "QR library unavailable. Check your internet connection.";

        return;

    }

    qrResult.innerHTML = "";

    try {

        new QRCode(qrResult, {
            text: text,
            width: 220,
            height: 220,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });

        qrGenerated = true;

        downloadQrBtn.hidden = false;

        qrStatus.textContent = "Your QR code is ready!";

    } catch (error) {

        console.error(error);

        qrStatus.textContent =
            "Unable to generate the QR code.";

    }

});


downloadQrBtn.addEventListener("click", () => {

    if (!qrGenerated) {
        qrStatus.textContent = "Generate a QR code first.";
        return;
    }

    const canvas = qrResult.querySelector("canvas");

    if (canvas) {

        const link = document.createElement("a");

        link.download = "xulous-qr-code.png";
        link.href = canvas.toDataURL("image/png");

        link.click();

        qrStatus.textContent = "QR code downloaded!";

        return;

    }

    const image = qrResult.querySelector("img");

    if (image && image.src) {

        const link = document.createElement("a");

        link.download = "xulous-qr-code.png";
        link.href = image.src;

        link.click();

        qrStatus.textContent = "QR code downloaded!";

    }

});

console.log("Welcome to Xulous!");
