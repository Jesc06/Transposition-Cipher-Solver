var textData = [];
var keyLength = 5;
var tab;
var tbo;

function LoadDataForTable(){
    text = $('#inputText').val();
    keyLength = $('#keylength').val();
    
    if (keyLength == ""){
        $('#keylength').val(1);
        keyLength = 1;
    }


    textData = [];
    
    for (i = 0; i < text.length; i++){
        textData.push(text[i]);
    }


    makeTable();
    $('#table').dragtable();
    $('#table').dragtable( "option", "change", function(){onOrderChange()} );
}

function onOrderChange(){
	$('#currentText').val(tbo.textContent);
}

function makeTable(){

    //Delete any existing elements.
    $('#infoholder').remove();
    $('#tableHold').remove();
    $('#currentTextHold').remove();

    //Create to be attached.
    infoHolder = document.createElement('div');
    infoHolder.id = 'infoholder';
    document.getElementById('holders').appendChild(infoHolder);
    
    tableHolder = document.createElement('div');
    tableHolder.id = 'tableHold';
    document.getElementById('holders').appendChild(tableHolder);
    
    textHolder = document.createElement('div');
    textHolder.id = 'currentTextHold';
    document.getElementById('holders').appendChild(textHolder);


    info2 = document.createElement('div');
    info2.className = 'info';
    info2.id = 'info2';

    information = "Now try to arrange these to form words (by clicking and dragging the table numbers). The text box below shows the output if you tried to decrypt with this key. If you think the period is wrong\
    simply change the number, and press reload.";
    txt = document.createTextNode(information);
    info2.appendChild(txt);

    
    document.getElementById('infoholder').appendChild(info2);

    row = new Array();
    cell = new Array();
    
    row_num = 12; //edit this value to suit
    cell_num = 12; //edit this value to suit
    tab = document.createElement('table');
    tab.setAttribute('id', 'table');
    
    
    tbh = document.createElement('thead');
    tbhr = document.createElement('tr');
    for (th = 0; th < keyLength; th++) {
            row[th] = document.createElement('th');
            cont = document.createTextNode(th);
            row[th].appendChild(cont);
            tbhr.appendChild(row[th]);
    }
    tbh.appendChild(tbhr);

    tab.appendChild(tbh);

    tbo = document.createElement('tbody');
	
    for (c = 0; c < (textData.length/keyLength); c++) {
        row[c] = document.createElement('tr');
        
        for (k = 0; k < keyLength; k++) {
            cell[k] = document.createElement('td');
			rowData = textData[k + (c * keyLength)];
			if (rowData == undefined){
				rowData = '-';
			}
            cont = document.createTextNode(rowData);
            cell[k].appendChild(cont);
            row[c].appendChild(cell[k]);
        }
        tbo.appendChild(row[c]);
    }
    tab.appendChild(tbo);
    
    document.getElementById('tableHold').appendChild(tab);

    //The solved text will go here
    solved = document.createElement('Textarea');
    solved.id = 'currentText';
    
    document.getElementById('currentTextHold').appendChild(solved);
}