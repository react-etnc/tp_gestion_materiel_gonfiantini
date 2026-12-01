import RequestCard from "./components/RequestCard.tsx";
import {initialRequests, type RequestStatus} from "./data/requests.ts";
import "./styles/style.css"
import AddNewRequest from "./components/AddNewRequest.tsx";
import {useState} from "react";

function App() {
    const [requests, setRequests] = useState(initialRequests);
    const [pendingOnly, setPendingOnly] = useState(false);

    // Fonction permettant d'ajouter une requête avec le nom de l'item
    function handleAddRequestItem(item: string) {
        setRequests(prevRequests => [
            ...prevRequests,
            {id: prevRequests.length + 1, item, status: 'pending'},
        ]);
    }

    function handleMarkStatus(id: number, status: RequestStatus) {
        setRequests(prevRequests =>
            prevRequests.map(request =>
                request.id === id ? {...request, status: status} : request
            )
        );
    }

    // Tableau des requêtes avec le filtre
    const visibleRequests = pendingOnly
        ? requests.filter(request => request.status === 'pending') // Filtre appliqué
        : requests; // Sans filtre

    return (
        <>
            <main>
                <header className="page-head"><h1>Gestion matériel</h1></header>
                <div className="workspace">
                    <section className="panel">
                        <AddNewRequest onAddRequestItem={handleAddRequestItem}/>
                    </section>
                    <section className="panel">
                        <div className="panel-head">
                            <h2>Registre des demandes</h2>
                            <p>{pendingOnly} en attentes</p>
                        </div>
                        <div className="filter">
                            <label>En attente uniquement</label>
                            <input type="checkbox"
                                   checked={pendingOnly}
                                   onChange={e => setPendingOnly(e.target.checked)}
                            />
                        </div>

                        <ul className="request-list">
                            {visibleRequests.map((material) => (
                                <li key={material.id}>
                                    <RequestCard material={material} handleMarkStatus={handleMarkStatus}/>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>
            </main>
        </>
    )
}

export default App
