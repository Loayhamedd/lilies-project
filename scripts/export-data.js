// scripts/export-data.js
const fs = require("fs");
const path = require("path");
const http = require("http");

// إعدادات الاتصال
const STRAPI_URL = "http://localhost:1337";
const TOKEN =
  "f69192f93c33bdfebccbc5777b07b0ac5c37f64632700fd5cc394b9d8d244186b13ec82ae241daad63563773a05c58dcff7729556205a46e44441a686151c2eb7ff668a30d0a195986989619a67cabb4a7d0f0dc7d88263f2e3f2671822fc7f9105176b26eb6813fb9dd4096f7ee041929f4d8d35e9cebf89e2c33821337687d";

// أنواع المحتوى
const collections = [
  { name: "products", file: "products.json" },
  { name: "categories", file: "categories.json" },
  { name: "orders", file: "orders.json" },
  { name: "reviews", file: "reviews.json" },
  { name: "boxes", file: "boxes.json" },
  { name: "custom-boxes", file: "custom-boxes.json" },
];

async function exportCollection(collection) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: "localhost",
      port: 1337,
      path: `/api/${collection.name}?populate=*`,
      method: "GET",
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    };

    const req = http.request(options, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => {
        try {
          const jsonData = JSON.parse(data);
          // استخراج البيانات من هيكل Strapi
          const items = jsonData.data || [];
          resolve(items);
        } catch (e) {
          reject(e);
        }
      });
    });

    req.on("error", reject);
    req.end();
  });
}

async function exportAll() {
  console.log("🚀 بدء تصدير البيانات...");

  const exportDir = path.join(__dirname, "../database/exports");
  if (!fs.existsSync(exportDir)) {
    fs.mkdirSync(exportDir, { recursive: true });
  }

  let totalItems = 0;

  for (const collection of collections) {
    try {
      console.log(`📦 تصدير ${collection.name}...`);
      const data = await exportCollection(collection);

      fs.writeFileSync(
        path.join(exportDir, collection.file),
        JSON.stringify(data, null, 2),
      );

      const count = data ? data.length : 0;
      totalItems += count;
      console.log(`✅ تم تصدير ${collection.name}: ${count} عنصر`);
    } catch (error) {
      console.log(`❌ فشل تصدير ${collection.name}:`, error.message);
      // في حالة الفشل، ننشئ ملفاً فارغاً
      fs.writeFileSync(
        path.join(exportDir, collection.file),
        JSON.stringify([], null, 2),
      );
      console.log(`📄 تم إنشاء ملف فارغ لـ ${collection.name}`);
    }
  }

  console.log("🎉 تم التصدير بنجاح!");
  console.log(`📊 إجمالي العناصر المصدرة: ${totalItems}`);
  console.log(`📁 الملفات موجودة في: ${exportDir}`);
}

// تشغيل السكربت
exportAll();
