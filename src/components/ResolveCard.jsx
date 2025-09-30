export default function ResolveCard({card}){
    return(
        <>
        <div className="p-4 bg-green-300 my-4 rounded-2xl">
            <h1>{card.title}</h1>
        </div>
        </>
    )
}