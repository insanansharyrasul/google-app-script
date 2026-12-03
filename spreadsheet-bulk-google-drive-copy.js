function ambilLinkFoto() {
  // Ganti teks di bawah ini dengan ID Folder Google Drive Anda
  var folderId = 'ID_FOLDER_GOOGLE_DRIVE'; 
  
  var folder = DriveApp.getFolderById(folderId);
  var files = folder.getFiles();
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  
  // Membuat judul kolom di baris pertama
  sheet.appendRow(['Nama File', 'Link View (Drive)', 'Direct Link (Gambar)']);
  
  while (files.hasNext()) {
    var file = files.next();
    var fileName = file.getName();
    var fileId = file.getId();
    var viewUrl = file.getUrl();
    // Format link langsung jika ingin digunakan untuk rumus =IMAGE() di Sheets
    var directUrl = 'https://drive.google.com/uc?export=view&id=' + fileId;
    
    sheet.appendRow([fileName, viewUrl, directUrl]);
  }
}
