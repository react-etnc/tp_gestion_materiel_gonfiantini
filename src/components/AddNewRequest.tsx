import {useState} from "react";

type AddNewRequestProps = {
    onAddRequestItem: (item: string) => void
}

export default function AddNewRequest(props: AddNewRequestProps) {
    const [newRequestItem, setnewRequestItem] = useState('');
    const [errorSize, setErrorSize] = useState('');
    return (
        <>
            <section className="entry">
                <h3>Nouvelle demande</h3>
                <label>Matériel demandé</label>
                <input
                    type={"search"}
                    aria-invalid={errorSize !== ''}
                    onChange={event => {
                        setnewRequestItem(event.target.value)
                        setErrorSize('')
                    }}
                />
                {errorSize && <p className="message">{errorSize}</p>}
                <p className="preview">Aperçu : {newRequestItem}</p>
                <button onClick={() => {
                    if (newRequestItem.length < 2 || newRequestItem.length > 40) {
                        setErrorSize("Saisissez entre 2 et 40 caractères")
                    } else {
                        props.onAddRequestItem(newRequestItem);
                    }
                }}>
                    Ajouter la demande
                </button>
            </section>

        </>

    )
}