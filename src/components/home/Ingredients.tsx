import Image from "next/image";
import styles from './Ingredients.module.css';

const photos: Record<string, string> = { Almonds: "almonds", Pistachios: "pistachios", Cashews: "cashews", Walnuts: "walnuts", Dates: "dates", Raisins: "raisins", "Poppy seeds": "poppy-seeds" };

const groups = [
  { label: '01 / NUTS', title: 'বাদামের বৈচিত্র্য', description: 'প্রতিটি কামড়ে বাদামের আলাদা স্বাদ ও গঠন।', items: [
    ['কাঠবাদাম', 'Almonds', 'মচমচে গঠন'], ['পেস্তাবাদাম', 'Pistachios', 'স্বতন্ত্র বাদামের স্বাদ'], ['কাজুবাদাম', 'Cashews', 'কোমল বাদামের স্বাদ'], ['আখরোট', 'Walnuts', 'ভিন্ন স্বাদ ও টেক্সচার'] ] },
  { label: '02 / FRUITS', title: 'ফলের মিষ্টতা', description: 'খেজুর ও কিশমিশের নিজস্ব মিষ্ট স্বাদ।', items: [
    ['খেজুর', 'Dates', 'মিশ্রণকে একত্র রাখতে সাহায্য করে'], ['কিশমিশ', 'Raisins', 'ফলের মিষ্ট স্বাদ'] ] },
  { label: '03 / FINISH', title: 'শেষের ছোট্ট ছোঁয়া', description: 'বাইরের আবরণে মিহি পোস্তদানা।', items: [
    ['পোস্তদানা', 'Poppy seeds', 'মিহি বাইরের আবরণ'] ] },
];

export default function Ingredients() {
  return <section id="ingredients" className={styles.section} aria-labelledby="ingredients-title">
    <div className={styles.shell}>
      <header className={styles.header}><p className={styles.eyebrow}>WHAT’S INSIDE?</p><h2 id="ingredients-title">কী আছে Energy Snack-এ?</h2><p>সাতটি পরিচিত উপকরণ, নিজস্ব এক স্বাদ। ছবিগুলো AI ডেমো।</p></header>
      <ul className={styles.items}>{groups.flatMap(group=>group.items).map(([name,english,role],i)=><li key={english}><span className={styles.number}>{String(i+1).padStart(2,"0")}</span><div className={styles.photo}><Image src={`/images/ingredients/${photos[english]}-natural.webp`} alt={name} fill sizes="(max-width: 600px) 40vw, 200px" /></div><h3>{name}</h3><p>{role}</p></li>)}</ul>
      <aside className={styles.note}><strong>উপকরণ সম্পর্কে আরও জানুন</strong><p>প্রস্তুতিতে সামান্য পানি ব্যবহার করা হয়। রেসিপিতে আলাদা করে চিনি বা তেল যোগ করা হয় না। খেজুর ও কিশমিশে প্রাকৃতিক চিনি রয়েছে।</p><p><strong>অ্যালার্জি সতর্কতা:</strong> এতে কাঠবাদাম, পেস্তা, কাজুবাদাম ও আখরোট রয়েছে।</p></aside>
    </div>
  </section>;
}
