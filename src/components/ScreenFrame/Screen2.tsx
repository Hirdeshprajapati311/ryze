const Screen2 = () => {
  return (
    <div className="w-full h-full overflow-hidden bg-black">
      <video
        src="/videos/demo.mp4"
        className="w-full h-full object-cover"
        autoPlay={true}
        muted
        loop
        playsInline
        disablePictureInPicture={true}
        controlsList="nodownload noplaybackrate nofullscreen"
        controls={false}
      />
    </div>
  );
}
export default Screen2;