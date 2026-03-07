function show_discount() {
    let price_of_budget = document.getElementById("budgetNumber").value;
    let fixedDiscount = Number(price_of_budget * 0.2).toFixed(2);

    document.getElementById("brands_for_laptop").innerHTML = 
        `<h2>Recommended Brands:</h2>
        <button type="button" class="btn btn-outline-primary">ASUS</button>
        <button type="button" class="btn btn-outline-secondary">MSI</button>
        <button type="button" class="btn btn-outline-info">HP</button>
        <h3 class="text-muted">Eligible Discount</h3>
        <p id="resultsDiscounts">0.00</p>`;

    document.getElementById("resultsDiscounts").innerHTML = fixedDiscount;
}

function showStores(){
    document.getElementById("locations_of_store").innerHTML = 
        `<img src="download.png">
            <p>Quezon city: SM North EDSA (5/f Annex), VStore (5/f Annex, Trinoma Mall (level 2), Gateway Mall (Cubao), and SM Fairview</p>
            <p>Mandaluyong City, SM Megamall (4/F Bdig. B.), SM Cherry Shaw</p>
            <p>San Juan City Vmall Greenhills (3/f) and GH Mall</p>
            <p>Taguig City: Market Market! (4/f)</p>
            <p>Makati City: Glorieta 2 (3/f) and One Ayala</p>
            <p>Pasay/Manila: SM Mall of Asia (2/f North Parking)</p>
            <p>Marikina City: SM Marikina</p>`;
}



   


