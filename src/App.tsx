import RequestCard from "./components/RequestCard.tsx";
import {initialRequests, type RequestStatus, type TypesSortRequest} from "./data/requests.ts";
import "./styles/style.css"
import AddNewRequest from "./components/AddNewRequest.tsx";
import {useState} from "react";

function App() {
    const [requests, setRequests] = useState(initialRequests);
    const [pendingOnly, setPendingOnly] = useState(false);

    // Fonction permettant d'ajouter une requête avec le nom de l'item
    function handleAddRequestItem(item: string) {
        setRequests(prevRequests =>
            [...prevRequests, {id: prevRequests.length + 1, item, status: 'pending'},]);
    }

    function handleMarkStatus(id: number, status: RequestStatus) {
        setRequests(prevRequests =>
            prevRequests.map(request =>
                request.id === id ? {...request, status: status} : request
            )
        );
    }

    function countPendingRequest(): number {
        let count = 0;
        for (const request of requests) {
            if (request.status === 'pending') {
                count++;
            }
        }
        return count;
    }

    function sortRequests(typeSortRequest: TypesSortRequest) {
        switch (typeSortRequest) {
            case "asc":
                setRequests([...requests].sort((a, b) => a.item.localeCompare(b.item)));
                break;
            case "desc":
                setRequests([...requests].sort((a, b) => b.item.localeCompare(a.item)));
                break;
            default :
                setRequests(requests);
        }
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
                            <p>{countPendingRequest()} en attentes</p>
                        </div>
                        <div className="filter">
                            <label>En attente uniquement</label>
                            <input type="checkbox"
                                   checked={pendingOnly}
                                   onChange={e => setPendingOnly(e.target.checked)}
                            />
                        </div>
                        <div className="sort-order">
                            <label>Ordre d'affichage </label>
                            <select onChange={event => (sortRequests(event.target.value as TypesSortRequest))}>
                                <option value="asc">Ordre alphabétique</option>
                                <option value="desc">Ordre inverse</option>
                            </select>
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
