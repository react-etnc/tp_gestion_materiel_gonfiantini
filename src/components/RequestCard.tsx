import type {MaterialRequest} from "../data/requests.ts";
import {type RequestStatus} from "./../data/requests.ts";

type RequestCardProps = {
    material: MaterialRequest;
    handleMarkStatus: (id: number, status: RequestStatus) => void;
}

export default function RequestCard(props: RequestCardProps) {
    const isPending: boolean = props.material.status === 'pending';
    return (
        <>
            <section className="request-card">
                <span className="ticket-id">{props.material.id}</span>
                <div className="request-name">
                    <h3>{props.material.item}</h3>
                </div>
                <span className={"status " + props.material.status}>{isPending ? "En attente" : "Traitée"}</span>
                <span>{isPending ? <button onClick={() => {
                    props.handleMarkStatus(props.material.id,
                        'done'
                    )
                }}>Marquer comme traitée</button> : ''}</span>
                <span>{!isPending ? <button onClick={() => {
                    props.handleMarkStatus(props.material.id, 'pending')
                }}>Rouvrir</button> : ''}</span>
            </section>
        </>

    )
}