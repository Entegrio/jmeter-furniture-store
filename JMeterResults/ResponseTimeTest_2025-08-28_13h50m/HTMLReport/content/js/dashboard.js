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

    var data = {"OkPercent": 99.90459400601472, "KoPercent": 0.09540599398527429};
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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.9955477202806872, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.9994824016563147, 500, 1500, "S01_T01_Open_Application-40"], "isController": false}, {"data": [0.9982486865148862, 500, 1500, "S01_T09_Click_Place_Order-0"], "isController": false}, {"data": [1.0, 500, 1500, "S01_T11_Fill_Fields_And_Place_Order-1"], "isController": false}, {"data": [0.8761140819964349, 500, 1500, "S01_T11_Fill_Fields_And_Place_Order-0"], "isController": false}, {"data": [0.9994824016563147, 500, 1500, "S01_T01_Open_Application-36"], "isController": false}, {"data": [0.9997412008281573, 500, 1500, "S01_T01_Open_Application-37"], "isController": false}, {"data": [1.0, 500, 1500, "S01_T01_Open_Application-38"], "isController": false}, {"data": [0.9992236024844721, 500, 1500, "S01_T01_Open_Application-39"], "isController": false}, {"data": [0.9966356107660456, 500, 1500, "S01_T01_Open_Application-10"], "isController": false}, {"data": [0.9958592132505176, 500, 1500, "S01_T01_Open_Application-11"], "isController": false}, {"data": [0.9963768115942029, 500, 1500, "S01_T01_Open_Application-12"], "isController": false}, {"data": [0.9927423535510628, 500, 1500, "S01_T02_Open_Tables_Category"], "isController": false}, {"data": [0.9981884057971014, 500, 1500, "S01_T01_Open_Application-13"], "isController": false}, {"data": [0.9982486865148862, 500, 1500, "S01_T09_Click_Place_Order"], "isController": false}, {"data": [0.9728260869565217, 500, 1500, "S01_T01_Open_Application"], "isController": false}, {"data": [0.999124343257443, 500, 1500, "S01_T10_Select_County_In_Dropdown"], "isController": false}, {"data": [0.9984309623430963, 500, 1500, "S01_T05_Open_Chairs_Category-2"], "isController": false}, {"data": [0.9963711767755313, 500, 1500, "S01_T02_Open_Tables_Category-10"], "isController": false}, {"data": [0.9975635224504003, 500, 1500, "Add_Table_to_Cart"], "isController": false}, {"data": [0.9994769874476988, 500, 1500, "S01_T05_Open_Chairs_Category-3"], "isController": false}, {"data": [0.9976671850699844, 500, 1500, "S01_T02_Open_Tables_Category-11"], "isController": false}, {"data": [0.9989539748953975, 500, 1500, "S01_T05_Open_Chairs_Category-4"], "isController": false}, {"data": [0.9971487817522032, 500, 1500, "S01_T02_Open_Tables_Category-12"], "isController": false}, {"data": [0.9989539748953975, 500, 1500, "S01_T05_Open_Chairs_Category-5"], "isController": false}, {"data": [0.9989539748953975, 500, 1500, "S01_T05_Open_Chairs_Category-6"], "isController": false}, {"data": [0.9984309623430963, 500, 1500, "S01_T05_Open_Chairs_Category-7"], "isController": false}, {"data": [0.9984309623430963, 500, 1500, "S01_T05_Open_Chairs_Category-8"], "isController": false}, {"data": [0.997907949790795, 500, 1500, "S01_T05_Open_Chairs_Category-9"], "isController": false}, {"data": [0.9968944099378882, 500, 1500, "S01_T01_Open_Application-8"], "isController": false}, {"data": [0.9997407983411094, 500, 1500, "S01_T02_Open_Tables_Category-2"], "isController": false}, {"data": [0.9974120082815735, 500, 1500, "S01_T01_Open_Application-7"], "isController": false}, {"data": [0.9997407983411094, 500, 1500, "S01_T02_Open_Tables_Category-3"], "isController": false}, {"data": [0.9981884057971014, 500, 1500, "S01_T01_Open_Application-6"], "isController": false}, {"data": [0.9997407983411094, 500, 1500, "S01_T02_Open_Tables_Category-4"], "isController": false}, {"data": [0.9965034965034965, 500, 1500, "S01_T08_Open_Cart"], "isController": false}, {"data": [0.9984472049689441, 500, 1500, "S01_T01_Open_Application-5"], "isController": false}, {"data": [0.9997407983411094, 500, 1500, "S01_T02_Open_Tables_Category-5"], "isController": false}, {"data": [0.9994815966822188, 500, 1500, "S01_T02_Open_Tables_Category-0"], "isController": false}, {"data": [0.9905857740585774, 500, 1500, "S01_T05_Open_Chairs_Category-0"], "isController": false}, {"data": [0.9971532091097308, 500, 1500, "S01_T01_Open_Application-9"], "isController": false}, {"data": [0.9997407983411094, 500, 1500, "S01_T02_Open_Tables_Category-1"], "isController": false}, {"data": [0.9994769874476988, 500, 1500, "S01_T05_Open_Chairs_Category-1"], "isController": false}, {"data": [0.9950828157349897, 500, 1500, "S01_T01_Open_Application-0"], "isController": false}, {"data": [0.9970434782608696, 500, 1500, "Open_Random_Product-0"], "isController": false}, {"data": [0.9987060041407867, 500, 1500, "S01_T01_Open_Application-4"], "isController": false}, {"data": [0.9984383133784487, 500, 1500, "Open_Random_Product-3"], "isController": false}, {"data": [0.9987060041407867, 500, 1500, "S01_T01_Open_Application-3"], "isController": false}, {"data": [0.9984167194426853, 500, 1500, "Open_Random_Product-4"], "isController": false}, {"data": [0.9989648033126294, 500, 1500, "S01_T01_Open_Application-2"], "isController": false}, {"data": [0.9992144540455616, 500, 1500, "Open_Random_Product-1"], "isController": false}, {"data": [0.9987060041407867, 500, 1500, "S01_T01_Open_Application-1"], "isController": false}, {"data": [0.9650753768844221, 500, 1500, "Open_Random_Product-2"], "isController": false}, {"data": [0.9997412008281573, 500, 1500, "S01_T01_Open_Application-21"], "isController": false}, {"data": [0.9997412008281573, 500, 1500, "S01_T01_Open_Application-22"], "isController": false}, {"data": [0.9994824016563147, 500, 1500, "S01_T01_Open_Application-23"], "isController": false}, {"data": [1.0, 500, 1500, "S01_T01_Open_Application-24"], "isController": false}, {"data": [1.0, 500, 1500, "S01_T01_Open_Application-20"], "isController": false}, {"data": [0.9997407983411094, 500, 1500, "S01_T02_Open_Tables_Category-6"], "isController": false}, {"data": [0.9981855883877657, 500, 1500, "S01_T02_Open_Tables_Category-7"], "isController": false}, {"data": [0.9974079834110938, 500, 1500, "S01_T02_Open_Tables_Category-8"], "isController": false}, {"data": [0.997926386728875, 500, 1500, "S01_T02_Open_Tables_Category-9"], "isController": false}, {"data": [0.9987060041407867, 500, 1500, "S01_T01_Open_Application-18"], "isController": false}, {"data": [0.9994824016563147, 500, 1500, "S01_T01_Open_Application-19"], "isController": false}, {"data": [0.9683478260869566, 500, 1500, "Open_Random_Product"], "isController": false}, {"data": [0.9989648033126294, 500, 1500, "S01_T01_Open_Application-14"], "isController": false}, {"data": [0.9994824016563147, 500, 1500, "S01_T01_Open_Application-15"], "isController": false}, {"data": [0.9992236024844721, 500, 1500, "S01_T01_Open_Application-16"], "isController": false}, {"data": [0.9997412008281573, 500, 1500, "S01_T01_Open_Application-17"], "isController": false}, {"data": [0.9997412008281573, 500, 1500, "S01_T01_Open_Application-32"], "isController": false}, {"data": [0.9973849372384938, 500, 1500, "S01_T05_Open_Chairs_Category-10"], "isController": false}, {"data": [0.9997412008281573, 500, 1500, "S01_T01_Open_Application-33"], "isController": false}, {"data": [0.9994824016563147, 500, 1500, "S01_T01_Open_Application-34"], "isController": false}, {"data": [0.9717573221757322, 500, 1500, "S01_T05_Open_Chairs_Category"], "isController": false}, {"data": [0.9968619246861925, 500, 1500, "S01_T05_Open_Chairs_Category-12"], "isController": false}, {"data": [1.0, 500, 1500, "S01_T01_Open_Application-35"], "isController": false}, {"data": [0.9973849372384938, 500, 1500, "S01_T05_Open_Chairs_Category-11"], "isController": false}, {"data": [0.9984309623430963, 500, 1500, "S01_T05_Open_Chairs_Category-14"], "isController": false}, {"data": [0.9965034965034965, 500, 1500, "S01_T08_Open_Cart-0"], "isController": false}, {"data": [0.9994769874476988, 500, 1500, "S01_T05_Open_Chairs_Category-13"], "isController": false}, {"data": [0.9994824016563147, 500, 1500, "S01_T01_Open_Application-30"], "isController": false}, {"data": [0.9997412008281573, 500, 1500, "S01_T01_Open_Application-31"], "isController": false}, {"data": [0.7513368983957219, 500, 1500, "S01_T11_Fill_Fields_And_Place_Order"], "isController": false}, {"data": [1.0, 500, 1500, "S01_T01_Open_Application-29"], "isController": false}, {"data": [0.9994824016563147, 500, 1500, "S01_T01_Open_Application-25"], "isController": false}, {"data": [0.9997412008281573, 500, 1500, "S01_T01_Open_Application-26"], "isController": false}, {"data": [0.9994824016563147, 500, 1500, "S01_T01_Open_Application-27"], "isController": false}, {"data": [0.9994824016563147, 500, 1500, "S01_T01_Open_Application-28"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 144645, 138, 0.09540599398527429, 36.024840125825754, 1, 4475, 5.0, 115.0, 152.0, 481.0, 78.87457119160067, 3003.924372092371, 104.92173130556242], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["S01_T01_Open_Application-40", 1932, 0, 0.0, 3.8592132505175942, 1, 645, 2.0, 4.0, 5.0, 12.670000000000073, 1.0561047445997624, 1.6151558726489097, 0.6930687386435942], "isController": false}, {"data": ["S01_T09_Click_Place_Order-0", 571, 0, 0.0, 94.28371278458849, 65, 845, 87.0, 112.80000000000007, 127.0, 218.439999999998, 0.3169450713653727, 4.1509524709365255, 0.3441397156389357], "isController": false}, {"data": ["S01_T11_Fill_Fields_And_Place_Order-1", 561, 0, 0.0, 70.0249554367201, 50, 224, 67.0, 83.80000000000001, 93.0, 135.0, 0.3172913611346927, 2.5999920032043033, 0.255010537318215], "isController": false}, {"data": ["S01_T11_Fill_Fields_And_Place_Order-0", 561, 0, 0.0, 478.1925133689836, 311, 3137, 432.0, 617.8, 771.499999999999, 1167.9999999999993, 0.31674711441120323, 0.15744558714385007, 2.206998420922474], "isController": false}, {"data": ["S01_T01_Open_Application-36", 1932, 0, 0.0, 4.415631469979291, 1, 800, 3.0, 5.0, 6.0, 13.670000000000073, 1.0560937758796272, 0.4920219985030472, 0.708531664091117], "isController": false}, {"data": ["S01_T01_Open_Application-37", 1932, 0, 0.0, 4.622670807453425, 1, 725, 3.0, 5.0, 5.349999999999909, 29.670000000000073, 1.0560943531750067, 1.4522028690904907, 0.708532051397685], "isController": false}, {"data": ["S01_T01_Open_Application-38", 1932, 0, 0.0, 4.457039337474115, 2, 351, 3.0, 5.0, 6.0, 13.340000000000146, 1.056102435376589, 4.357549984475513, 0.6920358731813392], "isController": false}, {"data": ["S01_T01_Open_Application-39", 1932, 0, 0.0, 4.865424430641825, 1, 840, 3.0, 4.0, 5.0, 19.01000000000022, 1.0561030126814357, 1.7791710662417657, 0.6879108490805836], "isController": false}, {"data": ["S01_T01_Open_Application-10", 1932, 0, 0.0, 16.70755693581775, 2, 819, 6.0, 11.0, 30.0, 376.6700000000001, 1.0559979535940278, 2.387191268688349, 0.6971236490523074], "isController": false}, {"data": ["S01_T01_Open_Application-11", 1932, 0, 0.0, 27.03519668737061, 8, 930, 15.0, 21.0, 37.34999999999991, 430.7800000000025, 1.0559956448378376, 31.681704450144377, 0.6878409131902711], "isController": false}, {"data": ["S01_T01_Open_Application-12", 1932, 0, 0.0, 16.918219461697728, 2, 838, 6.0, 11.0, 24.0, 395.0700000000015, 1.056012383548945, 5.384124910188389, 0.6961019129839238], "isController": false}, {"data": ["S01_T02_Open_Tables_Category", 1929, 0, 0.0, 160.15707620528764, 102, 1447, 138.0, 189.0, 262.5, 670.6000000000008, 1.0562877045154246, 450.44220240367054, 9.648940613317658], "isController": false}, {"data": ["S01_T01_Open_Application-13", 1932, 0, 0.0, 10.292960662525887, 2, 1029, 5.0, 9.0, 12.0, 179.12000000000262, 1.0560343178357199, 2.8468624093734523, 0.7569620989174008], "isController": false}, {"data": ["S01_T09_Click_Place_Order", 571, 0, 0.0, 94.28371278458849, 65, 845, 87.0, 112.80000000000007, 127.0, 218.439999999998, 0.3169450713653727, 4.1509524709365255, 0.3441397156389357], "isController": false}, {"data": ["S01_T01_Open_Application", 1932, 0, 0.0, 230.90217391304353, 134, 3501, 182.0, 296.0, 494.0, 1037.1100000000024, 1.0547883953622068, 769.244371066723, 29.395393531067942], "isController": false}, {"data": ["S01_T10_Select_County_In_Dropdown", 571, 0, 0.0, 51.36077057793341, 35, 501, 48.0, 62.0, 70.0, 112.0, 0.31695421982079597, 0.2686221489038158, 0.25776598551114005], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-2", 956, 0, 0.0, 9.883891213389125, 2, 1184, 5.0, 8.0, 10.0, 134.3199999999988, 0.5277572140160391, 15.690846195862791, 0.3916948072775291], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-10", 1929, 0, 0.0, 16.125453602903047, 1, 1145, 6.0, 9.0, 13.0, 350.40000000000055, 1.0569104354701115, 14.043220883014698, 0.7328187589685343], "isController": false}, {"data": ["Add_Table_to_Cart", 2873, 0, 0.0, 77.12634876435787, 47, 1350, 67.0, 90.0, 105.29999999999973, 298.45999999999503, 1.581943053353824, 1.1449701296747297, 1.4865958218780575], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-3", 956, 0, 0.0, 8.026150627615074, 2, 504, 5.0, 8.0, 10.0, 87.1799999999987, 0.5277566313227977, 14.979099447794601, 0.36901733205773746], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-11", 1929, 0, 0.0, 15.372731985484695, 2, 1293, 6.0, 9.0, 15.0, 240.10000000000014, 1.0569127518249415, 17.916868550448818, 0.7317882236756675], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-4", 956, 0, 0.0, 10.308577405857738, 2, 1184, 5.0, 9.0, 11.0, 173.88999999999885, 0.5277566313227977, 3.837016660699962, 0.3628326840344234], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-12", 1929, 0, 0.0, 17.244686365992724, 2, 1142, 6.0, 9.0, 26.0, 373.0000000000009, 1.056913910006164, 14.805991991130744, 0.7255961706389973], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-5", 956, 0, 0.0, 10.54811715481172, 2, 1184, 6.0, 9.0, 11.0, 169.74999999999875, 0.5277566313227977, 2.6124773772993435, 0.3592249726874902], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-6", 956, 0, 0.0, 11.479079497907948, 2, 1184, 6.0, 9.0, 12.0, 217.3399999999981, 0.527755757285348, 6.449021880989696, 0.3819013829574638], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-7", 956, 0, 0.0, 12.572175732217566, 2, 1187, 6.0, 9.0, 12.149999999999977, 223.72999999999945, 0.5277575053631424, 4.696718547985081, 0.3896334707563825], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-8", 956, 0, 0.0, 12.116108786610871, 2, 698, 6.0, 10.0, 14.0, 197.00999999999965, 0.5277580880583139, 13.76859557141406, 0.3752030157289576], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-9", 956, 0, 0.0, 14.771966527196675, 3, 682, 7.0, 11.0, 23.0, 238.0, 0.5277586707547721, 23.742422332079173, 0.36695720075917754], "isController": false}, {"data": ["S01_T01_Open_Application-8", 1932, 0, 0.0, 26.672877846790893, 12, 827, 19.0, 24.0, 32.0, 253.03000000000065, 1.0559875642706715, 34.42783791619137, 0.6898981254854291], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-2", 1929, 0, 0.0, 5.632452047693104, 2, 812, 5.0, 8.0, 9.0, 13.0, 1.0564496828186452, 48.471963872665775, 0.7314676026547063], "isController": false}, {"data": ["S01_T01_Open_Application-7", 1932, 0, 0.0, 15.292960662525871, 1, 1636, 6.0, 11.0, 18.699999999999818, 287.0100000000002, 1.0559967992146708, 0.6692493301635211, 0.7538414650643792], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-3", 1929, 0, 0.0, 5.534473820632445, 2, 817, 5.0, 7.0, 8.0, 12.0, 1.0564485256546121, 43.078243706696696, 0.7562273137742486], "isController": false}, {"data": ["S01_T01_Open_Application-6", 1932, 0, 0.0, 16.793995859213226, 5, 1584, 10.0, 15.0, 19.0, 221.02000000000044, 1.0557382818241978, 16.139910202819785, 0.7010762027738813], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-4", 1929, 0, 0.0, 5.805080352514256, 2, 814, 5.0, 8.0, 9.0, 14.0, 1.0564491042363116, 53.95952096430555, 0.7490059078862912], "isController": false}, {"data": ["S01_T08_Open_Cart", 572, 0, 0.0, 112.55419580419586, 67, 1477, 97.0, 142.0, 179.05000000000007, 400.29999999999836, 0.3161426179040629, 2.855209975591524, 0.20592492787305658], "isController": false}, {"data": ["S01_T01_Open_Application-5", 1932, 0, 0.0, 10.9332298136646, 2, 1595, 5.0, 8.0, 12.0, 218.34000000000015, 1.0557417432744278, 1.0008165630619899, 0.7567523823861622], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-5", 1929, 0, 0.0, 6.039398652151374, 2, 820, 5.0, 8.0, 10.0, 13.0, 1.0564485256546121, 53.61594786133524, 0.7902730182142897], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-0", 1929, 0, 0.0, 128.66355624675992, 88, 1017, 121.0, 156.0, 172.5, 238.10000000000014, 1.0562958022509124, 10.683771598210047, 0.6839102704026901], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-0", 956, 0, 0.0, 160.67573221757345, 98, 1586, 136.0, 195.9000000000002, 265.5999999999999, 662.8399999999956, 0.5276098336318156, 5.03032695873771, 0.3416067575174743], "isController": false}, {"data": ["S01_T01_Open_Application-9", 1932, 0, 0.0, 16.104554865424475, 2, 827, 7.0, 11.0, 27.34999999999991, 284.380000000001, 1.0559956448378376, 3.832068628921928, 0.6981533706593905], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-1", 1929, 0, 0.0, 4.903058579574906, 2, 812, 4.0, 7.0, 8.0, 11.0, 1.056447368493114, 10.521243918684496, 0.7263075658390158], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-1", 956, 0, 0.0, 8.331589958158995, 2, 1188, 5.0, 8.0, 9.0, 84.6599999999969, 0.5277566313227977, 3.1282135155105797, 0.3618019093638711], "isController": false}, {"data": ["S01_T01_Open_Application-0", 1932, 0, 0.0, 150.50155279503116, 97, 2487, 138.0, 174.0, 206.0, 404.3600000000006, 1.0548131583027773, 11.553662459243373, 0.6380038002210084], "isController": false}, {"data": ["Open_Random_Product-0", 2875, 0, 0.0, 123.35165217391307, 79, 1508, 111.0, 145.0, 170.0, 368.3599999999915, 1.581296806385469, 15.55430840557568, 1.055787403650898], "isController": false}, {"data": ["S01_T01_Open_Application-4", 1932, 0, 0.0, 9.568840579710143, 2, 1617, 5.0, 8.0, 11.0, 125.69000000000051, 1.0557423201850062, 2.188401280408603, 0.7701557745880856], "isController": false}, {"data": ["Open_Random_Product-3", 1921, 0, 0.0, 13.795939614783975, 3, 1107, 5.0, 7.0, 12.899999999999864, 294.47999999999956, 1.0568440140046962, 50.82614496048113, 0.7592928759030763], "isController": false}, {"data": ["S01_T01_Open_Application-3", 1932, 0, 0.0, 11.042960662525898, 2, 1611, 5.0, 9.0, 12.0, 179.41000000000167, 1.0557417432744278, 3.758650284966937, 0.758814377978495], "isController": false}, {"data": ["Open_Random_Product-4", 1579, 0, 0.0, 14.220392653578195, 4, 783, 5.0, 7.0, 12.0, 295.00000000000136, 0.8686911921094892, 4.3756925477546345, 0.6532150565667058], "isController": false}, {"data": ["S01_T01_Open_Application-2", 1932, 0, 0.0, 13.056935817805394, 4, 685, 8.0, 12.0, 15.0, 208.44000000000233, 1.0557417432744278, 11.393229522428502, 0.742318413239832], "isController": false}, {"data": ["Open_Random_Product-1", 2546, 0, 0.0, 5.413197172034561, 1, 1035, 3.0, 5.0, 6.0, 13.5300000000002, 1.400439273685768, 14.89465949654318, 1.0321389743459988], "isController": false}, {"data": ["S01_T01_Open_Application-1", 1932, 0, 0.0, 14.504658385093164, 5, 1640, 9.0, 13.0, 17.0, 173.3700000000008, 1.0557394356384189, 37.18664576789607, 0.685612035839403], "isController": false}, {"data": ["Open_Random_Product-2", 1990, 69, 3.4673366834170856, 152.41758793969845, 3, 4123, 6.0, 8.0, 149.6999999999989, 4091.0, 1.0921524183766993, 6.680251541499048, 0.7835058444217904], "isController": false}, {"data": ["S01_T01_Open_Application-21", 1932, 0, 0.0, 5.614389233954445, 2, 857, 4.0, 7.0, 8.0, 15.0, 1.0560562530337019, 52.034591897733634, 0.7043812703340023], "isController": false}, {"data": ["S01_T01_Open_Application-22", 1932, 0, 0.0, 4.8866459627329215, 1, 754, 3.0, 6.0, 7.0, 12.0, 1.0560568302880597, 8.904378148492414, 0.6827242398932574], "isController": false}, {"data": ["S01_T01_Open_Application-23", 1932, 0, 0.0, 5.179606625258789, 1, 640, 3.0, 6.0, 7.0, 16.340000000000146, 1.0560677982407616, 29.807195562800228, 0.7466729354749134], "isController": false}, {"data": ["S01_T01_Open_Application-24", 1932, 0, 0.0, 4.440993788819868, 1, 480, 3.0, 5.0, 7.0, 13.0, 1.0560706845819694, 6.376732560450754, 0.6847958345336207], "isController": false}, {"data": ["S01_T01_Open_Application-20", 1932, 0, 0.0, 5.302795031055901, 2, 435, 4.0, 7.0, 9.0, 16.0, 1.0560568302880597, 77.96990275613342, 0.7146947103414311], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-6", 1929, 0, 0.0, 5.428719543805084, 2, 821, 4.0, 8.0, 9.0, 13.0, 1.0564479470735462, 31.946360146781366, 0.7510684623725992], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-7", 1929, 0, 0.0, 11.155520995334392, 2, 891, 7.0, 10.0, 12.0, 106.40000000000009, 1.056908698210652, 48.16462491589659, 0.7513960276341354], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-8", 1929, 0, 0.0, 12.09642301710732, 2, 767, 7.0, 10.0, 12.0, 139.30000000000086, 1.056908698210652, 44.96190202678269, 0.74726747803175], "isController": false}, {"data": ["S01_T02_Open_Tables_Category-9", 1929, 0, 0.0, 13.201140487299128, 2, 1147, 7.0, 10.0, 12.0, 177.60000000000036, 1.0569104354701115, 58.4262390146584, 0.7751364619512243], "isController": false}, {"data": ["S01_T01_Open_Application-18", 1932, 0, 0.0, 7.054865424430632, 2, 914, 4.0, 7.0, 9.0, 20.0, 1.056049326030632, 5.1019719018863485, 0.7012827555672165], "isController": false}, {"data": ["S01_T01_Open_Application-19", 1932, 0, 0.0, 5.5869565217391255, 2, 801, 4.0, 7.0, 8.0, 16.670000000000073, 1.0560533667713792, 38.8523983500806, 0.7146923663794588], "isController": false}, {"data": ["Open_Random_Product", 2875, 69, 2.4, 236.39095652173907, 79, 4475, 119.0, 175.0, 332.39999999999964, 4209.48, 1.5777440948468406, 92.12341229210821, 4.275596998643689], "isController": false}, {"data": ["S01_T01_Open_Application-14", 1932, 0, 0.0, 6.1801242236024745, 1, 811, 3.0, 6.0, 9.0, 25.0, 1.0560441308379644, 1.0955039028742766, 0.779657580970216], "isController": false}, {"data": ["S01_T01_Open_Application-15", 1932, 0, 0.0, 5.08902691511387, 1, 866, 3.0, 6.0, 8.0, 21.0, 1.05604355359749, 1.4316283370320366, 0.7507809638857155], "isController": false}, {"data": ["S01_T01_Open_Application-16", 1932, 0, 0.0, 5.142857142857144, 1, 813, 3.0, 6.0, 8.0, 16.0, 1.0560481715389551, 1.7770748013965307, 0.7600659203361425], "isController": false}, {"data": ["S01_T01_Open_Application-17", 1932, 0, 0.0, 5.051759834368538, 2, 813, 3.0, 7.0, 8.0, 16.670000000000073, 1.0560470170498026, 3.254922040178162, 0.696124742684196], "isController": false}, {"data": ["S01_T01_Open_Application-32", 1932, 0, 0.0, 5.105072463768119, 1, 672, 3.0, 6.0, 7.0, 14.670000000000073, 1.0560816528224493, 17.981302329201203, 0.7105861902291676], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-10", 956, 0, 0.0, 16.876569037656918, 1, 746, 7.0, 11.0, 41.14999999999998, 306.5799999999997, 0.5277598361515488, 3.1309738930361646, 0.35819637316926406], "isController": false}, {"data": ["S01_T01_Open_Application-33", 1932, 0, 0.0, 5.023291925465842, 1, 732, 3.0, 5.0, 7.0, 16.0, 1.0560845392393896, 26.057724208537888, 0.8580686881320041], "isController": false}, {"data": ["S01_T01_Open_Application-34", 1932, 0, 0.0, 5.171842650103522, 1, 624, 4.0, 6.0, 7.0, 14.0, 1.0560856938105834, 4.137776405114637, 0.737403585033757], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category", 956, 0, 0.0, 206.8797071129707, 116, 1613, 157.0, 298.60000000000014, 536.15, 937.8699999999995, 0.5276045923675042, 185.50818465767514, 5.528512964944649], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-12", 956, 0, 0.0, 21.61192468619246, 2, 742, 7.0, 13.0, 107.04999999999984, 415.72999999999945, 0.5277607102025088, 15.183380802814577, 0.3690201840869105], "isController": false}, {"data": ["S01_T01_Open_Application-35", 1932, 0, 0.0, 4.377329192546583, 1, 324, 3.0, 5.0, 6.0, 12.0, 1.0560880029605448, 2.453625071950095, 0.7425618770816331], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-11", 956, 0, 0.0, 21.27301255230126, 3, 743, 8.0, 13.0, 88.14999999999998, 400.8599999999999, 0.5277612929047573, 36.346440820072594, 0.3741745103992713], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-14", 956, 0, 0.0, 9.233263598326364, 1, 626, 3.0, 6.0, 8.0, 264.20999999999765, 0.5277639150807987, 11.924282944427178, 0.3618069027214069], "isController": false}, {"data": ["S01_T08_Open_Cart-0", 572, 0, 0.0, 112.55419580419586, 67, 1477, 97.0, 142.0, 179.05000000000007, 400.29999999999836, 0.3161426179040629, 2.855209975591524, 0.20592492787305658], "isController": false}, {"data": ["S01_T05_Open_Chairs_Category-13", 956, 0, 0.0, 8.105648535564873, 2, 538, 4.0, 7.0, 9.0, 166.8599999999999, 0.5277615842563641, 25.041426856198495, 0.36695922655325314], "isController": false}, {"data": ["S01_T01_Open_Application-30", 1932, 0, 0.0, 5.265010351966863, 1, 653, 3.0, 6.0, 7.0, 13.0, 1.0560770345881627, 21.215481501877377, 0.6930505539484818], "isController": false}, {"data": ["S01_T01_Open_Application-31", 1932, 0, 0.0, 5.191511387163566, 1, 508, 4.0, 6.0, 7.0, 15.340000000000146, 1.0560799209798586, 66.35984717742554, 0.6878958079038727], "isController": false}, {"data": ["S01_T11_Fill_Fields_And_Place_Order", 561, 0, 0.0, 548.3172905525847, 377, 3219, 499.0, 697.0, 843.499999999999, 1238.8999999999992, 0.3167376362225903, 2.7528954710752482, 2.461497882311078], "isController": false}, {"data": ["S01_T01_Open_Application-29", 1932, 0, 0.0, 5.723602484472057, 1, 488, 4.0, 7.0, 8.0, 15.340000000000146, 1.056076457311717, 38.52178427161472, 0.7157393177483706], "isController": false}, {"data": ["S01_T01_Open_Application-25", 1932, 0, 0.0, 5.190993788819871, 1, 660, 4.0, 6.0, 8.0, 13.670000000000073, 1.0560689527753513, 55.38615717529023, 0.713671596992718], "isController": false}, {"data": ["S01_T01_Open_Application-26", 1932, 0, 0.0, 5.576604554865417, 1, 1011, 4.0, 7.0, 8.0, 14.0, 1.056072416394267, 41.5984269006707, 0.704392051169223], "isController": false}, {"data": ["S01_T01_Open_Application-27", 1932, 0, 0.0, 6.148550724637688, 2, 739, 4.0, 7.0, 8.0, 17.0, 1.056072416394267, 41.83563653798061, 0.7136739376414383], "isController": false}, {"data": ["S01_T01_Open_Application-28", 1932, 0, 0.0, 5.5403726708074545, 2, 661, 4.0, 7.0, 8.0, 12.0, 1.0560776118652397, 53.83631191183255, 0.6930509327865635], "isController": false}]}, function(index, item){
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
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8080 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 69, 50.0, 0.047702996992637144], "isController": false}, {"data": ["Assertion failed", 69, 50.0, 0.047702996992637144], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 144645, 138, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8080 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 69, "Assertion failed", 69, "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["Open_Random_Product-2", 1990, 69, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to localhost:8080 [localhost/127.0.0.1, localhost/0:0:0:0:0:0:0:1] failed: Connection refused: connect", 69, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["Open_Random_Product", 2875, 69, "Assertion failed", 69, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
