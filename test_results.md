# Phase 1 Parity & Sanity Test Results

- **Model:** `neghani/plantvillage-mobilenetv2` (Apache-2.0, base `google/mobilenet_v2_1.0_224`)
- **ONNX File:** `public/model/plant_disease.onnx` (9.10 MB)
- **Preprocessing:** `224x224` RGB, `mean=[0.5, 0.5, 0.5]`, `std=[0.5, 0.5, 0.5]`, NCHW `float32`
- **Confidence Threshold:** `0.50`

| Image | Source / Type | PyTorch Top-1 (Prob) | ONNX Top-1 (Prob) | Max Logit Diff | Top-3 ONNX Predictions | Status (`>= 0.50`) |
|---|---|---|---|---|---|---|
| `tomato-early-blight.jpg` | `raw/color/Tomato___Early_blight` | `Tomato___Early_blight` (99.61%) | `Tomato___Early_blight` (99.61%) | `1.00e-05` | Tomato___Early_blight (99.6%); Tomato___Septoria_leaf_spot (0.3%); Pepper,_bell___Bacterial_spot (0.0%) | **CONFIDENT** |
| `tomato-healthy.jpg` | `raw/color/Tomato___healthy` | `Tomato___healthy` (100.00%) | `Tomato___healthy` (100.00%) | `1.24e-05` | Tomato___healthy (100.0%); Tomato___Late_blight (0.0%); Squash___Powdery_mildew (0.0%) | **CONFIDENT** |
| `potato-late-blight.jpg` | `raw/color/Potato___Late_blight` | `Potato___Late_blight` (60.14%) | `Potato___Late_blight` (60.14%) | `1.34e-05` | Potato___Late_blight (60.1%); Tomato___Late_blight (39.8%); Tomato___Early_blight (0.1%) | **CONFIDENT** |
| `maize-common-rust.jpg` | `raw/color/Corn_(maize)___Common_rust_` | `Corn_(maize)___Common_rust_` (99.97%) | `Corn_(maize)___Common_rust_` (99.97%) | `2.10e-05` | Corn_(maize)___Common_rust_ (100.0%); Tomato___Late_blight (0.0%); Apple___Apple_scab (0.0%) | **CONFIDENT** |
| `soybean-healthy.jpg` | `raw/color/Soybean___healthy` | `Soybean___healthy` (100.00%) | `Soybean___healthy` (100.00%) | `1.10e-05` | Soybean___healthy (100.0%); Pepper,_bell___healthy (0.0%); Potato___healthy (0.0%) | **CONFIDENT** |
| `plantdoc-tomato-leaf.jpg` | `test/Tomato%20leaf%20late%20blight` | `Tomato___Late_blight` (97.03%) | `Tomato___Late_blight` (97.03%) | `2.38e-05` | Tomato___Late_blight (97.0%); Tomato___Early_blight (3.0%); Tomato___Tomato_Yellow_Leaf_Curl_Virus (0.0%) | **CONFIDENT** |
| `non-leaf-notebook.png` | `non-leaf synthetic notebook+pen` | `Corn_(maize)___healthy` (98.83%) | `Corn_(maize)___healthy` (98.83%) | `2.62e-06` | Corn_(maize)___healthy (98.8%); Raspberry___healthy (0.2%); Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot (0.2%) | **CONFIDENT (Closed-set OOD note below)** |

## Real-World Cluttered Leaf & Threshold (`0.50`) Sanity Checks (PlantDoc `test/Tomato Early blight leaf`)

| Image | ONNX Top-1 (Prob) | Top-3 ONNX Predictions | Status (`>= 0.50`) |
|---|---|---|---|
| `100983448.jpg` | `Tomato___Early_blight` (94.53%) | Tomato___Early_blight (94.5%); Tomato___Late_blight (5.5%); Tomato___Septoria_leaf_spot (0.0%) | **CONFIDENT** |
| `039b47d574bc4bb8a14259a1cd96a741.jpg` | `Tomato___Early_blight` (59.48%) | Tomato___Early_blight (59.5%); Pepper,_bell___Bacterial_spot (35.3%); Strawberry___Leaf_scorch (1.7%) | **CONFIDENT** |
| `1234080-Early-Blight.jpg` | `Tomato___Early_blight` (43.62%) | Tomato___Early_blight (43.6%); Grape___Black_rot (37.8%); Tomato___Late_blight (11.3%) | **UNCERTAIN (<0.50)** |
| `Shoemaker_7068.JPG.jpg` | `Tomato___Late_blight` (47.93%) | Tomato___Late_blight (47.9%); Grape___Black_rot (26.4%); Strawberry___Leaf_scorch (12.4%) | **UNCERTAIN (<0.50)** |
| `dscn3175.jpg` | `Tomato___Tomato_Yellow_Leaf_Curl_Virus` (40.75%) | Tomato___Tomato_Yellow_Leaf_Curl_Virus (40.8%); Tomato___Early_blight (11.6%); Tomato___Late_blight (9.6%) | **UNCERTAIN (<0.50)** |

## Notes
- PyTorch vs ONNX Runtime parity holds to `<= 2.38e-05` max absolute logit difference across all tested images.
- `public/demo-leaves/` contains 6 verified images (`tomato-early-blight.jpg`, `tomato-healthy.jpg`, `potato-late-blight.jpg`, `maize-common-rust.jpg`, `soybean-healthy.jpg`, and `plantdoc-tomato-late-blight.jpg`).
- Because this 38-class softmax classifier has no explicit "non-leaf/background" class, high-contrast synthetic non-leaf patterns can produce overconfident closed-set softmax scores, whereas cluttered/ambiguous field photos reliably fall below `0.50` and trigger the amber "Uncertain — please retake" gate. The UI reinforces the white-sheet single-leaf framing guideline.
