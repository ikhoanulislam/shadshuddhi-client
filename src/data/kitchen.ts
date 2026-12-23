export const kitchenSteps = [
    {
        "title":  "Roasting",
        "description":  "চার ধরনের বাদাম ভেজে প্রস্তুত করা হয়।",
        "name":  "বাদাম ভাজা",
        "id":  "roasting",
        "image":  "/images/kitchen/roasting.webp"
    },
    {
        "title":  "Blending",
        "description":  "খেজুর, কিশমিশ ও সামান্য পানি মিশিয়ে পেস্ট তৈরি করা হয়।",
        "name":  "ফলের পেস্ট তৈরি",
        "id":  "blending",
        "image":  "/images/kitchen/blending.webp"
    },
    {
        "title":  "Mixing",
        "description":  "বাদামের টুকরো ও ফলের পেস্ট একসঙ্গে মেশানো হয়।",
        "name":  "উপকরণ মেশানো",
        "id":  "mixing",
        "image":  "/images/kitchen/mixing.webp"
    },
    {
        "title":  "Shaping",
        "description":  "মিশ্রণ রোল করে পোস্তদানার আবরণ দেওয়া হয় এবং গোলাকার চ্যাপ্টা স্ন্যাকসে কাটা হয়।",
        "name":  "গোলাকার স্ন্যাকস তৈরি",
        "id":  "shaping",
        "image":  "/images/kitchen/shaping.webp"
    },
    {
        "title":  "Cooling",
        "description":  "প্রস্তুত স্ন্যাকস রেফ্রিজারেটরে ঠান্ডা করা হয়।",
        "name":  "ঠান্ডা করা",
        "id":  "cooling",
        "image":  "/images/kitchen/cooling.webp"
    },
    {
        "title":  "Wrapping",
        "description":  "প্রতিটি স্ন্যাকস আলাদা সিলভার ফয়েলে মোড়ানোর পরিকল্পনা রয়েছে।",
        "name":  "প্যাকেজিং পরিকল্পনা",
        "id":  "wrapping",
        "image":  "/images/kitchen/wrapping.webp"
    }
] satisfies { id: string; title: string; name: string; description: string; image: string | null }[];