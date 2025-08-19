type Props = {
    text: string;
}

export function DefaultText ({text}:Props) {
    return (
        <p className='d-text'>{text}</p>
    )
}