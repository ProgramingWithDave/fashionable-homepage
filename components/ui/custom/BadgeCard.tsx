function BadgeCard({ label }: { label: string }) {
  return (
    <div className="pr-3 pt-1 pb-2 pl-6 bg-black rounded-l-[15px]">
      <h1 className="text-white text-sx ">{label}</h1>
    </div>
  );
}

export default BadgeCard;
