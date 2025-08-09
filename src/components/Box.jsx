export const Box = (props)=>{
    return (
        <div className="h-[100px] w-[100px] bg-blue-500 flex justify-center items-center border">
            <p>ini Box : { props.order } - { props.name}</p>
        </div>
    )
}