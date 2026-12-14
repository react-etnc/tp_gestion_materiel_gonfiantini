import type {MaterialRequest} from "../data/requests.ts";
import {type RequestStatus} from "./../data/requests.ts";

type RequestCardProps = {
    material: MaterialRequest;
    handleMarkStatus: (id: number, status: RequestStatus) => void;
    handleDelete: (id: number) => void;
    handleDuplicate: (id: number) => void;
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
                <button className="btn-delete" onClick={() => props.handleDelete(props.material.id)}>
                    <span className="btn-delete__fx" aria-hidden="true"/>
                    <span className="btn-delete__sparks" aria-hidden="true"/>
                    <span className="btn-delete__drips" aria-hidden="true"/>
                    <span className="btn-delete__icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                             strokeLinecap="round" strokeLinejoin="round">
                            <g className="btn-delete__lid">
                                <path d="M3 6h18"/>
                                <path d="M9 6V4h6v2"/>
                            </g>
                            <path d="M5 6l1 14a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-14"/>
                            <path d="M10 11v6M14 11v6"/>
                        </svg>
                    </span>
                    <span className="btn-delete__label" data-text="Supprimer">Supprimer</span>
                </button>
                <button className="btn-dup" onClick={() => props.handleDuplicate(props.material.id)}>
                    <span className="btn-dup__fx" aria-hidden="true"/>
                    <span className="btn-dup__clones" aria-hidden="true"/>
                    <span className="btn-dup__icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                             strokeLinecap="round" strokeLinejoin="round">
                            <rect className="btn-dup__back" x="8" y="8" width="12" height="12" rx="2"/>
                            <rect className="btn-dup__front" x="4" y="4" width="12" height="12" rx="2"/>
                        </svg>
                    </span>
                    <span className="btn-dup__label" data-text="Dupliquer">Dupliquer</span>
                </button>
            </section>
        </>

    )
}