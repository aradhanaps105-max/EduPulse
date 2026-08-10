function openAR() {

    const model = document.getElementById("heartModel");

    if (!model) {
        return;
    }

    /*
       If the device supports AR,
       Model Viewer will launch the
       appropriate AR experience.
    */

    if (model.canActivateAR) {

        model.activateAR();

    } else {

        alert(
            "AR is not supported on this device. " +
            "You can still rotate and explore the 3D model."
        );

    }
}


function scrollToExplore() {

    document
        .getElementById("explore")
        .scrollIntoView({
            behavior: "smooth"
        });

}
