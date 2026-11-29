/* Glossary, quiz, literature */
export const terms = [
  ['Copy space', 'Calm, even image area on which text and controls remain legible.'],
  ['Negative space', 'Empty space around a subject. Part of the composition, not mere leftover.'],
  ['12-column grid', 'Common layout grid in web design; can be divided into 2, 3, 4 and 6 columns.'],
  ['Contrast ratio', 'Ratio of the relative luminance of two colours according to WCAG. At least 4.5 : 1 for normal text, 3 : 1 for large text.'],
  ['ControlNet', 'Method by Zhang, Rao and Agrawala (2023) that adds a spatial condition such as edges, depth or pose to a pretrained image model.'],
  ['Zero convolution', 'Convolution layer in ControlNet initialised with zero, which does not disturb the existing model at the start of training.'],
  ['Conditioning', 'Additional input that controls image generation, such as text, edge image or depth map.'],
  ['Canny edges', 'Edge image according to John Canny’s method (1986), frequently used as a control map.'],
  ['Scribble', 'Rough, free sketch as a control map.'],
  ['Control strength', 'Slider for how closely an image follows the control map; depending on the tool control weight, strength or conditioning scale.'],
  ['Depth map', 'Greyscale image that indicates an estimated distance for each pixel.'],
  ['Relative depth', 'Depth as an order from near to far, without reliable distances in metres.'],
  ['MiDaS', 'Depth model by Ranftl et al. (IEEE TPAMI, online 2020) for estimating relative depth from an image.'],
  ['Depth Anything', 'Depth model by Yang et al. (2024), trained with large amounts of unlabelled images.'],
  ['Parallax', 'Layers move at different speeds when scrolling; slow at the back, fast at the front.'],
  ['prefers-reduced-motion', 'CSS media query with which a website takes the “reduce motion” system setting into account.'],
  ['Inpainting', 'A marked image area is regenerated, the rest is retained.'],
  ['Outpainting', 'An image is extended beyond its edge, for example for a different aspect ratio.'],
  ['Mask', 'Black-and-white image that defines which area is edited.'],
  ['C2PA', 'Open standard that documents the origin and editing of media in metadata.']
];

/* [question, answers, index correct, explanation] */
export const quiz = [
  ['What is copy space?', ['A storage space for images', 'A calm image area for text and controls', 'A copy of the image'], 1, 'Copy space keeps text on images legible.'],
  ['What contrast ratio does normal text on an image need at least?', ['3 : 1', '4.5 : 1', '7 : 1 always'], 1, 'WCAG 2.2, success criterion 1.4.3. For large text 3 : 1 is enough.'],
  ['What does ControlNet add to an image model?', ['A spatial condition such as edges or depth', 'A higher resolution', 'A watermark filter'], 0, 'Zhang, Rao and Agrawala 2023.'],
  ['What typically happens with very low control strength?', ['The image follows the template exactly', 'The image deviates clearly from the template', 'No image is created'], 1, 'The lower, the freer. Good values are found through test series.'],
  ['What do depth models such as MiDaS usually deliver?', ['Exact distances in metres', 'Relative depth: the order from near to far', 'Colour corrections'], 1, 'The order is often correct, real distances are not.'],
  ['How do parallax layers move when scrolling?', ['Fast at the back, slow at the front', 'Slow at the back, fast at the front', 'All at the same speed'], 1, 'Like looking out of a train window.'],
  ['A press photo is too narrow for the layout. What is appropriate?', ['Outpainting', 'Cropping or a different layout', 'Inpainting'], 1, 'Documentary images are not extended with invented content.'],
  ['After cutting out a foreground layer, a hole gapes behind it. What helps?', ['Inpainting', 'Outpainting', 'Higher contrast'], 0, 'Inpainting fills the hidden area.']
];

/* Literature: [authorship, title, place, year, note, URL] */
export const literature = [
  ['Zhang, L.; Rao, A.; Agrawala, M.', 'Adding Conditional Control to Text-to-Image Diffusion Models', 'Proceedings of the IEEE/CVF International Conference on Computer Vision (ICCV), pp. 3836–3847', '2023', 'ControlNet', 'https://openaccess.thecvf.com/content/ICCV2023/html/Zhang_Adding_Conditional_Control_to_Text-to-Image_Diffusion_Models_ICCV_2023_paper.html'],
  ['Canny, J.', 'A Computational Approach to Edge Detection', 'IEEE Transactions on Pattern Analysis and Machine Intelligence 8(6)', '1986', 'Canny edges', ''],
  ['Ranftl, R.; Lasinger, K.; Hafner, D.; Schindler, K.; Koltun, V.', 'Towards Robust Monocular Depth Estimation: Mixing Datasets for Zero-shot Cross-dataset Transfer', 'IEEE TPAMI 44(3), online 2020', '2022', 'MiDaS', ''],
  ['Yang, L.; Kang, B.; Huang, Z.; Xu, X.; Feng, J.; Zhao, H.', 'Depth Anything: Unleashing the Power of Large-Scale Unlabeled Data', 'arXiv:2401.10891', '2024', 'Depth Anything', 'https://arxiv.org/abs/2401.10891'],
  ['Hugging Face', 'Diffusers: ControlNet', 'Documentation, online', 'accessed November 2026', 'Parameter controlnet_conditioning_scale', 'https://huggingface.co/docs/diffusers/using-diffusers/controlnet'],
  ['W3C', 'Web Content Accessibility Guidelines (WCAG) 2.2', 'W3C Recommendation', '2023', 'Contrast 1.4.3, motion 2.3.3', 'https://www.w3.org/TR/WCAG22/'],
  ['MDN Web Docs', 'prefers-reduced-motion', 'Mozilla, online', 'accessed November 2026', 'Reduce motion', 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion']
];
