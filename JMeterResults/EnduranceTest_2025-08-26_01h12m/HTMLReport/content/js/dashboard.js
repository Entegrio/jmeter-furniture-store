/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 99.5552858195028, "KoPercent": 0.4447141804972076};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.9940640553064, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.9998687491796824, 500, 1500, "S01_T01_Open_Application-40"], "isController": false}, {"data": [0.9989042296734605, 500, 1500, "S01_T09_Click_Place_Order-0"], "isController": false}, {"data": [1.0, 500, 1500, "S01_T11_Fill_Fields_And_Place_Order-1"], "isController": false}, {"data": [0.9859402460456942, 500, 1500, "S01_T11_Fill_Fields_And_Place_Order-0"], "isController": false}, {"data": [0.999835936474603, 500, 1500, "S01_T01_Open_Application-36"], "isController": false}, {"data": [0.9996718729492059, 500, 1500, "S01_T01_Open_Application-37"], "isController": false}, {"data": [0.9997374983593648, 500, 1500, "S01_T01_Open_Application-38"], "isController": false}, {"data": [0.9998031237695235, 500, 1500, "S01_T01_Open_Application-39"], "isController": false}, {"data": [0.9984249901561885, 500, 1500, "S01_T01_Open_Application-10"], "isController": false}, {"data": [0.9979984249901562, 500, 1500, "S01_T01_Open_Application-11"], "isController": false}, {"data": [0.9977031106444415, 500, 1500, "S01_T01_Open_Application-12"], "isController": false}, {"data": [0.9936330817197243, 500, 1500, "S01_T02_Open_Tables_Category"], "isController": false}, {"data": [0.9988843680273002, 500, 1500, "S01_T01_Open_Application-13"], "isController": false}, {"data": [0.9989042296734605, 500, 1500, "S01_T09_Click_Place_Order"], "isController": false}, {"data": [0.9820514503215645, 500, 1500, "S01_T01_Open_Application"], "isController": false}, {"data": [0.5415479061609296, 500, 1500, "S01_T10_Select_County_In_Dropdown"], "isController": false}, {"data": [0.9992772667542706, 500, 1500, "S01_T05_Open_Chairs_Category-2"], "isController": false}, {"data": [0.9989497866754184, 500, 1500, "S01_T02_Open_Tables_Category-10"], "isController": false}, {"data": [0.9990801979764355, 500, 1500, "Add_Table_to_Cart"], "isController": false}, {"data": [0.9992772667542706, 500, 1500, "S01_T05_Open_Chairs_Category-3"], "isController": false}, {"data": [0.9984246800131277, 500, 1500, "S01_T02_Open_Tables_Category-11"], "isController": false}, {"data": [0.9988830486202366, 500, 1500, "S01_T05_Open_Chairs_Category-4"], "isController": false}, {"data": [0.9979652116836233, 500, 1500, "S01_T02_Open_Tables_Category-12"], "isController": false}, {"data": [0.9986859395532195, 500, 1500, "S01_T05_Open_Chairs_Category-5"], "isController": false}, {"data": [0.9987516425755585, 500, 1500, "S01_T05_Open_Chairs_Category-6"], "isController": false}, {"data": [0.9985545335085414, 500, 1500, "S01_T05_Open_Chairs_Category-7"], "isController": false}, {"data": [0.9984888304862024, 500, 1500, "S01_T05_Open_Chairs_Category-8"], "isController": false}, {"data": [0.9980289093298291, 500, 1500, "S01_T05_Open_Chairs_Category-9"], "isController": false}, {"data": [0.9988843680273002, 500, 1500, "S01_T01_Open_Application-8"], "isController": false}, {"data": [0.9999671808336068, 500, 1500, "S01_T02_Open_Tables_Category-2"], "isController": false}, {"data": [0.9990156188476178, 500, 1500, "S01_T01_Open_Application-7"], "isController": false}, {"data": [0.9999671808336068, 500, 1500, "S01_T02_Open_Tables_Category-3"], "isController": false}, {"data": [0.999114056962856, 500, 1500, "S01_T01_Open_Application-6"], "isController": false}, {"data": [1.0, 500, 1500, "S01_T02_Open_Tables_Category-4"], "isController": false}, {"data": [0.9976993865030674, 500, 1500, "S01_T08_Open_Cart"], "isController": false}, {"data": [0.9992124950780943, 500, 1500, "S01_T01_Open_Application-5"], "isController": false}, {"data": [0.9999671808336068, 500, 1500, "S01_T02_Open_Tables_Category-5"], "isController": false}, {"data": [0.9996061700032819, 500, 1500, "S01_T02_Open_Tables_Category-0"], "isController": false}, {"data": [0.9958607095926413, 500, 1500, "S01_T05_Open_Chairs_Category-0"], "isController": false}, {"data": [0.9989171807323796, 500, 1500, "S01_T01_Open_Application-9"], "isController": false}, {"data": [0.9999343616672136, 500, 1500, "S01_T02_Open_Tables_Category-1"], "isController": false}, {"data": [0.9990801576872537, 500, 1500, "S01_T05_Open_Chairs_Category-1"], "isController": false}, {"data": [0.9997046856542854, 500, 1500, "S01_T01_Open_Application-0"], "isController": false}, {"data": [0.9976792047992293, 500, 1500, "Open_Random_Product-0"], "isController": false}, {"data": [0.9993437458984119, 500, 1500, "S01_T01_Open_Application-4"], "isController": false}, {"data": [0.9974719285573577, 500, 1500, "Open_Random_Product-3"], "isController": false}, {"data": [0.99944218401365, 500, 1500, "S01_T01_Open_Application-3"], "isController": false}, {"data": [0.9970098078303166, 500, 1500, "Open_Random_Product-4"], "isController": false}, {"data": [0.9993437458984119, 500, 1500, "S01_T01_Open_Application-2"], "isController": false}, {"data": [0.9996532250074309, 500, 1500, "Open_Random_Product-1"], "isController": false}, {"data": [0.9994093713085707, 500, 1500, "S01_T01_Open_Application-1"], "isController": false}, {"data": [0.9636450079239303, 500, 1500, "Open_Random_Product-2"], "isController": false}, {"data": [0.9997374983593648, 500, 1500, "S01_T01_Open_Application-21"], "isController": false}, {"data": [0.9999015618847618, 500, 1500, "S01_T01_Open_Application-22"], "isController": false}, {"data": [0.999835936474603, 500, 1500, "S01_T01_Open_Application-23"], "isController": false}, {"data": [0.9997046856542854, 500, 1500, "S01_T01_Open_Application-24"], "isController": false}, {"data": [0.9998687491796824, 500, 1500, "S01_T01_Open_Application-20"], "isController": false}, {"data": [0.9998687233344273, 500, 1500, "S01_T02_Open_Tables_Category-6"], "isController": false}, {"data": [0.9995405316704956, 500, 1500, "S01_T02_Open_Tables_Category-7"], "isController": false}, {"data": [0.9994748933377092, 500, 1500, "S01_T02_Open_Tables_Category-8"], "isController": false}, {"data": [0.9989826058418116, 500, 1500, "S01_T02_Open_Tables_Category-9"], "isController": false}, {"data": [0.9997703110644441, 500, 1500, "S01_T01_Open_Application-18"], "isController": false}, {"data": [0.9998687491796824, 500, 1500, "S01_T01_Open_Application-19"], "isController": false}, {"data": [0.9696107194465122, 500, 1500, "Open_Random_Product"], "isController": false}, {"data": [0.9996390602441265, 500, 1500, "S01_T01_Open_Application-14"], "isController": false}, {"data": [0.9998687491796824, 500, 1500, "S01_T01_Open_Application-15"], "isController": false}, {"data": [0.9998687491796824, 500, 1500, "S01_T01_Open_Application-16"], "isController": false}, {"data": [0.9999671872949206, 500, 1500, "S01_T01_Open_Application-17"], "isController": false}, {"data": [0.9997374983593648, 500, 1500, "S01_T01_Open_Application-32"], "isController": false}, {"data": [0.9969776609724047, 500, 1500, "S01_T05_Open_Chairs_Category-10"], "isController": false}, {"data": [0.9997703110644441, 500, 1500, "S01_T01_Open_Application-33"], "isController": false}, {"data": [0.9997703110644441, 500, 1500, "S01_T01_Open_Application-34"], "isController": false}, {"data": [0.9781865965834429, 500, 1500, "S01_T05_Open_Chairs_Category"], "isController": false}, {"data": [0.9948751642575558, 500, 1500, "S01_T05_Open_Chairs_Category-12"], "isController": false}, {"data": [0.9997703110644441, 500, 1500, "S01_T01_Open_Application-35"], "isController": false}, {"data": [0.9963863337713534, 500, 1500, "S01_T05_Open_Chairs_Category-11"], "isController": false}, {"data": [0.9992115637319317, 500, 1500, "S01_T05_Open_Chairs_Category-14"], "isController": false}, {"data": [0.9976993865030674, 500, 1500, "S01_T08_Open_Cart-0"], "isController": false}, {"data": [0.9988830486202366, 500, 1500, "S01_T05_Open_Chairs_Category-13"], "isController": false}, {"data": [0.9995078094238089, 500, 1500, "S01_T01_Open_Application-30"], "isController": false}, {"data": [0.9997046856542854, 500, 1500, "S01_T01_Open_Application-31"], "isController": false}, {"data": [0.562719683655536, 500, 1500, "S01_T11_Fill_Fields_And_Place_Order"], "isController": false}, {"data": [0.9998031237695235, 500, 1500, "S01_T01_Open_Application-29"], "isController": false}, {"data": [0.9997703110644441, 500, 1500, "S01_T01_Open_Application-25"], "isController": false}, {"data": [0.9998031237695235, 500, 1500, "S01_T01_Open_Application-26"], "isController": false}, {"data": [0.9997374983593648, 500, 1500, "S01_T01_Open_Application-27"], "isController": false}, {"data": [0.9999671872949206, 500, 1500, "S01_T01_Open_Application-28"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 1141857, 5078, 0.4447141804972076, 32.00269823629437, 1, 4806, 5.0, 111.0, 138.0, 332.9900000000016, 79.11956199690079, 3018.6669831161607, 105.83349119241183], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["S01_T01_Open_Application-40", 15238, 0, 0.0, 3.509318808242548, 1, 1007, 2.0, 3.0, 4.0, 8.0, 1.0559954073416697, 1.614985767680352, 0.6929969860679709], "isController": false}, {"data": ["S01_T09_Click_Place_Order-0", 4563, 0, 0.0, 97.23230330922622, 61, 788, 92.0, 116.0, 126.0, 186.4399999999987, 0.3167910063845572, 4.18482868515747, 0.39838524443224016], "isController": false}, {"data": ["S01_T11_Fill_Fields_And_Place_Order-1", 2656, 0, 0.0, 67.17921686746985, 50, 177, 66.0, 79.0, 86.0, 102.0, 0.18495564128633304, 1.5153278598356916, 0.14865087185415243], "isController": false}, {"data": ["S01_T11_Fill_Fields_And_Place_Order-0", 4552, 0, 0.0, 223.39455184534197, 65, 1526, 244.0, 347.0, 417.34999999999945, 676.3500000000013, 0.3168353218485169, 1.8627274002085323, 2.3875483005077234], "isController": false}, {"data": ["S01_T01_Open_Application-36", 15238, 0, 0.0, 4.227785798661249, 1, 901, 3.0, 4.0, 5.0, 10.0, 1.0559947487164931, 0.49197499885828105, 0.7084652269221003], "isController": false}, {"data": ["S01_T01_Open_Application-37", 15238, 0, 0.0, 4.748260926630789, 1, 854, 3.0, 4.0, 5.0, 11.0, 1.0559943828139722, 1.4520747732233352, 0.7084649814386708], "isController": false}, {"data": ["S01_T01_Open_Application-38", 15238, 0, 0.0, 5.110710066937903, 2, 833, 3.0, 5.0, 5.0, 15.0, 1.0559948950775724, 4.357103309216552, 0.6919654048799327], "isController": false}, {"data": ["S01_T01_Open_Application-39", 15238, 0, 0.0, 4.077306733167123, 1, 851, 2.0, 4.0, 5.0, 10.0, 1.0559954073416697, 1.7789851385087874, 0.6878407584930604], "isController": false}, {"data": ["S01_T01_Open_Application-10", 15238, 0, 0.0, 14.199107494421845, 2, 1085, 6.0, 10.0, 20.0, 297.6100000000006, 1.0559820154578912, 2.3871473036180446, 0.6971131273921236], "isController": false}, {"data": ["S01_T01_Open_Application-11", 15238, 0, 0.0, 23.207376296101927, 7, 1086, 14.0, 20.0, 29.0, 326.0500000000029, 1.0559818691003822, 31.681264282465758, 0.6878319401269091], "isController": false}, {"data": ["S01_T01_Open_Application-12", 15238, 0, 0.0, 14.236907730673321, 2, 1762, 5.0, 9.0, 16.0, 306.4400000000023, 1.0559842840044715, 5.386789150883266, 0.6960833903349788], "isController": false}, {"data": ["S01_T02_Open_Tables_Category", 15235, 0, 0.0, 151.03688874302537, 97, 1605, 135.0, 169.0, 206.0, 563.6399999999994, 1.0559677460942016, 450.30536067294014, 9.646017868130041], "isController": false}, {"data": ["S01_T01_Open_Application-13", 15238, 0, 0.0, 9.394474340464658, 1, 1057, 5.0, 8.0, 11.0, 159.0, 1.0559865525607985, 2.846754413259589, 0.7569278609176037], "isController": false}, {"data": ["S01_T09_Click_Place_Order", 4563, 0, 0.0, 97.23230330922622, 61, 788, 92.0, 116.0, 126.0, 186.4399999999987, 0.3167910063845572, 4.18482868515747, 0.39838524443224016], "isController": false}, {"data": ["S01_T01_Open_Application", 15238, 0, 0.0, 207.21708885680428, 130, 2372, 177.0, 243.0, 399.0, 856.4400000000023, 1.0559220122805157, 770.1446392045218, 29.429357085861746], "isController": false}, {"data": ["S01_T10_Select_County_In_Dropdown", 4561, 2090, 45.82328436746327, 50.243367682525815, 34, 1008, 47.0, 57.0, 64.0, 85.0, 0.316847139629623, 0.2683641673151578, 0.2564841905712238], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-2", 7610, 0, 0.0, 8.5204993429698, 2, 1045, 5.0, 8.0, 9.0, 97.78000000000065, 0.5280036190103505, 15.698167756758238, 0.3918776859842445], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-10", 15235, 0, 0.0, 12.14072858549396, 2, 1142, 6.0, 8.0, 11.0, 226.63999999999942, 1.0559856782418917, 14.030916520407278, 0.732177569874749], "isController": false}, {"data": ["Add_Table_to_Cart", 22831, 0, 0.0, 71.47781525119358, 45, 1391, 66.0, 83.0, 91.0, 152.0, 1.5834577457237762, 1.1460925833087352, 1.5657400986555694], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-3", 7610, 0, 0.0, 8.820236530880408, 2, 1154, 5.0, 8.0, 9.449999999999818, 112.68000000000393, 0.5280036190103505, 14.986106229917995, 0.3691900304798935], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-11", 15235, 0, 0.0, 13.550443058746337, 2, 1038, 6.0, 8.0, 12.0, 269.6399999999994, 1.0559855318545468, 17.90114110682047, 0.7311462325047595], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-4", 7610, 0, 0.0, 9.811695137976367, 2, 1397, 5.0, 8.0, 10.0, 129.7900000000036, 0.5280036190103505, 3.8388111405077643, 0.363002488069616], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-12", 15235, 0, 0.0, 15.184771906793614, 1, 1192, 6.0, 8.0, 13.0, 331.6399999999994, 1.055985751435579, 14.792988166886019, 0.7249589680265743], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-5", 7610, 0, 0.0, 10.560709592641235, 2, 1151, 5.0, 8.0, 10.0, 163.12000000000262, 0.5280036190103505, 2.613700102985857, 0.35939308833028744], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-6", 7610, 0, 0.0, 10.548094612352173, 2, 1400, 6.0, 8.0, 10.0, 141.67000000000098, 0.5280036190103505, 6.452054834320651, 0.3820807438346384], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-7", 7610, 0, 0.0, 11.437187910643859, 1, 1400, 6.0, 8.0, 11.0, 211.0, 0.5280037289135884, 4.698907480776432, 0.3898152529869851], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-8", 7610, 0, 0.0, 12.81498028909334, 2, 1046, 6.0, 9.0, 11.0, 236.67000000000098, 0.5280038021824388, 13.775004672504082, 0.37537770311407764], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-9", 7610, 0, 0.0, 15.606044678055234, 2, 1052, 7.0, 10.0, 13.0, 327.670000000001, 0.528003765548011, 23.75344737272941, 0.3671276182326014], "isController": false}, {"data": ["S01_T01_Open_Application-8", 15238, 0, 0.0, 24.49684998031236, 8, 1100, 19.0, 23.0, 27.0, 226.0, 1.055981210492093, 34.42763306728446, 0.6898939744328224], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-2", 15235, 0, 0.0, 5.055726944535579, 2, 859, 4.0, 7.0, 8.0, 11.0, 1.0559850926927563, 48.45065857777869, 0.7311459284366839], "isController": false}, {"data": ["S01_T01_Open_Application-7", 15238, 0, 0.0, 12.367633547709694, 1, 1103, 6.0, 9.0, 13.0, 244.61000000000058, 1.0559810641348069, 0.6692356818603755, 0.7538302323071716], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-3", 15235, 0, 0.0, 4.99770265835248, 2, 853, 4.0, 7.0, 8.0, 11.0, 1.0559850194991602, 43.05936225245521, 0.7558955266532075], "isController": false}, {"data": ["S01_T01_Open_Application-6", 15238, 0, 0.0, 14.723388896180625, 5, 1115, 10.0, 14.0, 17.0, 160.61000000000058, 1.0559533301613617, 16.14323084261635, 0.7012190083102793], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-4", 15235, 0, 0.0, 5.292484410895955, 2, 484, 5.0, 8.0, 9.0, 12.0, 1.0559850926927563, 53.93583955972197, 0.748676930952091], "isController": false}, {"data": ["S01_T08_Open_Cart", 4564, 0, 0.0, 108.76796669588055, 67, 1038, 101.0, 129.0, 143.0, 258.45000000000255, 0.3168072053231385, 2.910383660710034, 0.20635781831106775], "isController": false}, {"data": ["S01_T01_Open_Application-5", 15238, 0, 0.0, 9.28875180469876, 2, 1105, 5.0, 8.0, 11.0, 156.61000000000058, 1.055953988734874, 1.0010412699750662, 0.7569045192689428], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-5", 15235, 0, 0.0, 5.388841483426327, 2, 589, 5.0, 8.0, 9.0, 13.0, 1.0559850926927563, 53.592450409140504, 0.7899263486354018], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-0", 15235, 0, 0.0, 122.75497210370867, 83, 1215, 118.0, 143.0, 153.0, 185.0, 1.0559688439632926, 10.680018598714788, 0.6836985776832647], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-0", 7610, 0, 0.0, 145.16110381077573, 97, 1107, 133.0, 164.0, 186.44999999999982, 460.2300000000023, 0.5279893319790164, 5.034230818714759, 0.34185246787313267], "isController": false}, {"data": ["S01_T01_Open_Application-9", 15238, 0, 0.0, 13.921315133219515, 2, 1089, 7.0, 10.0, 15.0, 257.0, 1.0559817959216427, 3.832016777557864, 0.6981442146864767], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-1", 15235, 0, 0.0, 4.368231046931444, 2, 586, 4.0, 6.0, 7.0, 10.0, 1.0559850194991602, 10.516649386370293, 0.7259897009056726], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-1", 7610, 0, 0.0, 7.8204993429697645, 2, 1403, 5.0, 7.0, 8.0, 71.34000000000196, 0.5280036922791707, 3.1296815418538673, 0.36197128123044703], "isController": false}, {"data": ["S01_T01_Open_Application-0", 15238, 0, 0.0, 135.6779104869399, 91, 1601, 134.0, 157.0, 168.0, 200.0, 1.0559247927648847, 11.561634436977027, 0.6410475054764232], "isController": false}, {"data": ["Open_Random_Product-0", 22837, 0, 0.0, 116.89079125979764, 75, 1293, 108.0, 134.0, 147.0, 328.0, 1.5835011343906187, 15.585845584825687, 1.0574036360608285], "isController": false}, {"data": ["S01_T01_Open_Application-4", 15238, 0, 0.0, 8.013190707441904, 2, 1105, 5.0, 8.0, 10.0, 94.83000000000175, 1.0559539155599986, 2.1888211199090137, 0.7703101317610537], "isController": false}, {"data": ["Open_Random_Product-3", 15229, 0, 0.0, 13.898811478101027, 3, 1359, 5.0, 6.0, 10.0, 340.7000000000007, 1.0560271314859528, 50.580423241757124, 0.7585963313536667], "isController": false}, {"data": ["S01_T01_Open_Application-3", 15238, 0, 0.0, 8.835542722142073, 2, 1105, 5.0, 8.0, 10.0, 122.0, 1.0559537692102785, 3.7591222148898837, 0.7589667716198877], "isController": false}, {"data": ["Open_Random_Product-4", 12541, 0, 0.0, 15.364484490869886, 3, 1363, 5.0, 7.0, 11.0, 368.89999999999964, 0.8696902845727027, 4.380724882600307, 0.6539663272665831], "isController": false}, {"data": ["S01_T01_Open_Application-2", 15238, 0, 0.0, 11.85851161569761, 4, 1108, 8.0, 11.0, 13.0, 134.0, 1.0559535496857744, 11.395523446978043, 0.7424673396228102], "isController": false}, {"data": ["Open_Random_Product-1", 20186, 0, 0.0, 4.442683047656775, 1, 1058, 3.0, 5.0, 5.0, 9.0, 1.3996965821706002, 15.360772199259907, 1.0313186606524183], "isController": false}, {"data": ["S01_T01_Open_Application-1", 15238, 0, 0.0, 12.813623835148997, 4, 770, 9.0, 13.0, 15.0, 118.0, 1.055953622860599, 37.194205155866115, 0.6857511320334945], "isController": false}, {"data": ["Open_Random_Product-2", 15775, 546, 3.4611727416798734, 153.37502377179115, 3, 4126, 6.0, 8.0, 165.39999999999782, 4088.0, 1.093888426292931, 6.691106173954819, 0.7848013587247085], "isController": false}, {"data": ["S01_T01_Open_Application-21", 15238, 0, 0.0, 5.335411471321687, 1, 1108, 4.0, 7.0, 8.0, 13.610000000000582, 1.055990650622742, 52.0313644015498, 0.7043375140384109], "isController": false}, {"data": ["S01_T01_Open_Application-22", 15238, 0, 0.0, 4.37334295839351, 1, 729, 3.0, 6.0, 7.0, 12.0, 1.0559907238027086, 8.903825513160003, 0.6826815030833917], "isController": false}, {"data": ["S01_T01_Open_Application-23", 15238, 0, 0.0, 4.630922693266859, 1, 697, 3.0, 6.0, 7.0, 12.0, 1.0559907969826856, 29.80501349343471, 0.7466184931791644], "isController": false}, {"data": ["S01_T01_Open_Application-24", 15238, 0, 0.0, 4.500590628691398, 1, 1107, 3.0, 5.0, 7.0, 12.0, 1.0559907969826856, 6.376244324452272, 0.6847440324184602], "isController": false}, {"data": ["S01_T01_Open_Application-20", 15238, 0, 0.0, 5.636172726079521, 2, 1166, 4.0, 7.0, 8.0, 15.0, 1.0559897724639336, 77.96496695306584, 0.7146493284350645], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-6", 15235, 0, 0.0, 5.101148670823758, 2, 689, 4.0, 8.0, 9.0, 12.0, 1.0559850926927563, 31.932388290934394, 0.7507394018362565], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-7", 15235, 0, 0.0, 9.663472267804394, 2, 1037, 7.0, 9.0, 11.0, 78.63999999999942, 1.055985312273606, 48.12253115888791, 0.7507395579445169], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-8", 15235, 0, 0.0, 9.981227436823135, 2, 1395, 7.0, 9.0, 11.0, 112.27999999999884, 1.0559855318545468, 44.92262620811918, 0.7466147705690351], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-9", 15235, 0, 0.0, 11.693009517558218, 2, 1393, 7.0, 9.0, 11.0, 168.63999999999942, 1.0559856050482141, 58.3751011078275, 0.7744581927648524], "isController": false}, {"data": ["S01_T01_Open_Application-18", 15238, 0, 0.0, 5.336133350833436, 2, 763, 4.0, 7.0, 8.0, 14.0, 1.0559897724639336, 5.101690384048193, 0.701243208276831], "isController": false}, {"data": ["S01_T01_Open_Application-19", 15238, 0, 0.0, 4.957540359627224, 1, 1014, 3.0, 6.0, 8.0, 14.0, 1.0559900651833742, 38.850064972334664, 0.7146495265352327], "isController": false}, {"data": ["Open_Random_Product", 22837, 546, 2.3908569426807373, 229.24635459999143, 79, 4806, 116.0, 151.0, 290.0, 4201.0, 1.5835005853966675, 92.59493963411062, 4.2859080893212695], "isController": false}, {"data": ["S01_T01_Open_Application-14", 15238, 0, 0.0, 5.595484971781046, 1, 1116, 3.0, 6.0, 8.0, 25.0, 1.055986698919606, 1.0954561822432212, 0.7796151800617404], "isController": false}, {"data": ["S01_T01_Open_Application-15", 15238, 0, 0.0, 4.387583672397957, 1, 1116, 3.0, 6.0, 7.0, 15.0, 1.0559890406660424, 1.4315715632331476, 0.7507422085985145], "isController": false}, {"data": ["S01_T01_Open_Application-16", 15238, 0, 0.0, 4.444152775954876, 1, 868, 3.0, 6.0, 7.0, 14.0, 1.0559893333850772, 1.7769861254787747, 0.7600235729539081], "isController": false}, {"data": ["S01_T01_Open_Application-17", 15238, 0, 0.0, 4.436080850505298, 1, 594, 3.0, 6.0, 8.0, 13.0, 1.0559891870255393, 3.254742996517966, 0.6960866223068741], "isController": false}, {"data": ["S01_T01_Open_Application-32", 15238, 0, 0.0, 4.750820317626955, 1, 970, 3.0, 5.0, 6.0, 10.0, 1.0559929923867049, 17.979790351988424, 0.710526534916445], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-10", 7610, 0, 0.0, 18.678843626806824, 1, 1050, 6.0, 10.0, 39.44999999999982, 387.3500000000049, 0.5280038388168717, 3.132425135291444, 0.3583619804469979], "isController": false}, {"data": ["S01_T01_Open_Application-33", 15238, 0, 0.0, 4.6424071400445905, 1, 1154, 3.0, 5.0, 6.0, 11.0, 1.055993651009691, 26.055480221805617, 0.8579948414453737], "isController": false}, {"data": ["S01_T01_Open_Application-34", 15238, 0, 0.0, 5.138994618716362, 2, 1123, 4.0, 5.0, 6.0, 12.0, 1.055993651009691, 4.1374226733091195, 0.7373393168671181], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category", 7610, 0, 0.0, 192.93272010512524, 113, 1788, 153.0, 232.90000000000055, 451.0, 955.0, 0.5279887824932518, 185.6435591379742, 5.532538707180266], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-12", 7610, 0, 0.0, 24.52930354796316, 2, 1378, 6.0, 10.0, 107.44999999999982, 501.0, 0.5280039120857528, 15.190382429881462, 0.36919023540371], "isController": false}, {"data": ["S01_T01_Open_Application-35", 15238, 0, 0.0, 4.696876230476437, 1, 882, 3.0, 5.0, 6.0, 11.0, 1.0559946755359686, 2.4534076506781326, 0.742496256236228], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-11", 7610, 0, 0.0, 22.76386333771351, 2, 1048, 7.0, 11.0, 87.44999999999982, 427.8900000000003, 0.5280039120857528, 36.363152566934204, 0.3743465236076724], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-14", 7610, 0, 0.0, 7.036925098554541, 1, 1144, 3.0, 5.0, 6.0, 108.78000000000065, 0.5280039853546542, 11.929698319398353, 0.36197148214742897], "isController": false}, {"data": ["S01_T08_Open_Cart-0", 4564, 0, 0.0, 108.76796669588055, 67, 1038, 101.0, 129.0, 143.0, 258.45000000000255, 0.3168072053231385, 2.910383660710034, 0.20635781831106775], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-13", 7610, 0, 0.0, 9.495269382391596, 1, 1144, 4.0, 6.0, 8.0, 204.01000000000295, 0.5280039487202011, 25.052935732201497, 0.3671277455945147], "isController": false}, {"data": ["S01_T01_Open_Application-30", 15238, 0, 0.0, 5.102244389027409, 1, 925, 3.0, 6.0, 7.0, 12.0, 1.055992846026153, 21.212402352344817, 0.6929953052046629], "isController": false}, {"data": ["S01_T01_Open_Application-31", 15238, 0, 0.0, 5.145229032681432, 1, 1157, 4.0, 6.0, 7.0, 12.0, 1.0559929923867049, 66.35438465478565, 0.6878391854706369], "isController": false}, {"data": ["S01_T11_Fill_Fields_And_Place_Order", 4552, 1896, 41.65202108963093, 262.64103690685437, 65, 1585, 309.0, 417.0, 484.34999999999945, 745.0, 0.31683397662973567, 3.377314744587234, 2.5361171679469257], "isController": false}, {"data": ["S01_T01_Open_Application-29", 15238, 0, 0.0, 5.354245964037283, 1, 862, 4.0, 6.0, 7.0, 12.610000000000582, 1.0559921874041711, 38.53866812768801, 0.7156822051352488], "isController": false}, {"data": ["S01_T01_Open_Application-25", 15238, 0, 0.0, 5.452618453865351, 1, 910, 4.0, 6.0, 8.0, 14.0, 1.0559913824228646, 55.41076755875, 0.7136191764029516], "isController": false}, {"data": ["S01_T01_Open_Application-26", 15238, 0, 0.0, 5.303583147394706, 1, 1002, 4.0, 6.0, 8.0, 13.0, 1.0559921142240016, 41.59526126982082, 0.7043384902490168], "isController": false}, {"data": ["S01_T01_Open_Application-27", 15238, 0, 0.0, 5.291245570284793, 1, 696, 4.0, 6.0, 8.0, 13.0, 1.0559921874041711, 41.83245964288815, 0.713619720394225], "isController": false}, {"data": ["S01_T01_Open_Application-28", 15238, 0, 0.0, 5.206063787898692, 1, 753, 4.0, 7.0, 8.0, 13.0, 1.0559921142240016, 53.85983134644123, 0.6929948249595012], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["Test failed: text expected to contain /aria-current=&quot;page&quot;&gt;Thank You/", 1896, 37.33753446238676, 0.16604531040226578], "isController": false}, {"data": ["Response was null", 2090, 41.1579361953525, 0.18303517866072547], "isController": false}, {"data": ["Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8080 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 546, 10.752264671130366, 0.04781684571710818], "isController": false}, {"data": ["Assertion failed", 546, 10.752264671130366, 0.04781684571710818], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 1141857, 5078, "Response was null", 2090, "Test failed: text expected to contain /aria-current=&quot;page&quot;&gt;Thank You/", 1896, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8080 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 546, "Assertion failed", 546, "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["S01_T10_Select_County_In_Dropdown", 4561, 2090, "Response was null", 2090, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["Open_Random_Product-2", 15775, 546, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8080 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 546, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["Open_Random_Product", 22837, 546, "Assertion failed", 546, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["S01_T11_Fill_Fields_And_Place_Order", 4552, 1896, "Test failed: text expected to contain /aria-current=&quot;page&quot;&gt;Thank You/", 1896, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
