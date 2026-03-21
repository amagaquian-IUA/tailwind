export default function ErrorMessage({ message }) {
    return (
        <div className="bg-rose-500 text-white p-4 rounded-lg text-center">
            <p>{message}</p>
        </div>
    )
}