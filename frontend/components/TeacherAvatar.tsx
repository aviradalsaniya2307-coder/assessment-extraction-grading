import Image from "next/image";

export default function TeacherAvatar() {
  return (
    <div className="mt-[20px] flex justify-center">
      <Image
        src="/teacher.png"
        alt="AI Teacher"
        width={92}
        height={92}
        priority
        className="
    h-[82px]
    w-[82px]
    object-contain
    md:h-[92px]
    md:w-[92px]
  "
      />
    </div>
  );
}