# Instructions to Add School Image

## ✅ Code Updated

The code has been updated to display the school image. Now you just need to save the image file.

## 📥 Save the Image

### Option 1: Manual Save (Recommended)
1. Right-click on the school uniform image you attached in the chat
2. Select "Save Image As..."
3. Navigate to: `C:\Users\cheth\OneDrive\Documents\tanish website\public\sectors\`
4. Save the file as: **`schools.jpg`**

### Option 2: Drag and Drop
1. Open folder: `C:\Users\cheth\OneDrive\Documents\tanish website\public\sectors\`
2. Drag the school image from the chat into this folder
3. Rename it to: **`schools.jpg`**

## 🎯 Expected Result

Once you save the image as `public/sectors/schools.jpg`:

1. Refresh http://localhost:3000
2. Scroll down to "Uniforms for Every Sector"
3. Pull the thread to reveal the hidden section
4. You'll see the **Schools & Educational Institutions** card with the actual image showing students in uniforms

## 📋 Image Path Structure

```
tanish website/
└── public/
    └── sectors/
        ├── schools.jpg      ← Save your image here
        ├── corporate.jpg    (pending)
        ├── healthcare.jpg   (pending)
        ├── industrial.jpg   (pending)
        ├── government.jpg   (pending)
        └── hospitality.jpg  (pending)
```

## ✅ What's Already Done

- [x] Created `/public/sectors/` folder
- [x] Updated code to display image when present
- [x] Set image path to `/sectors/schools.jpg`
- [x] Configured proper image rendering with:
  - 4:3 aspect ratio
  - Object-fit: cover
  - Center positioning
  - Hover effects

## 🔄 After Saving

The hot reload should automatically pick up the new image. If not:
1. Hard refresh the browser (Ctrl + Shift + R)
2. Or restart the dev server

---

**Next:** Once you confirm the school image is working, you can provide the remaining 5 sector images and I'll add them the same way!
