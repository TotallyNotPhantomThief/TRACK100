export default function VideoPlayer({video_url,title}){
return(
 <section className="horse-video">
   <h2>{title}</h2>
<div style={{position:"relative",paddingTop: "56.25%", maxWidth: 720 }}>
   <iframe src = {`https://www.youtube.com/embed/${video_url}`}
   title={title}
   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
   allowFullScreen
   style={{position: "absolute", inset: 0, width: "100%", height: "100%", border: 0} }
 />
</div>

 </section>

)


}