function salvarCredenciaisVision() {

  const json = {
  "type": "service_account",
  "project_id": "plucky-point-420713",
  "private_key_id": "c812a3f0d8706c6af04c2f1e3484e07268da4c32",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQDEv8opms5VzSKZ\n1ejLcATgVhZKN0UVDYjH8T9IenNUzmHnSNygu8v58JeoIFAWTNFuw7chJwWWL81v\nk/mJjgs8lVv/+RCcW8jT2aE6wPB/pdBD6g+RQHJChi+NXZe0OKe9P4vdsZkq6go7\nk6NA1P6wEQxKIkvq/E5XcLQfp7VVZsPwl/1qJ5ImCLZttC9g42+QgZBXvGMMr0ZP\nUUuqJ+2MPX8XjmWOAdxrI2nn+1YaVCappSC9l/Lfkjri9D9S4+s3bWdyOcn4s7z/\nzXp0Kx7UEJNJy6x9nPnj6QRgUQd2ZLnYdrvYsPfPbwLJWaaTiAJ5XDuq7GWNI19M\ndz7ZaRppAgMBAAECggEAEvOZbNADU4r2rARJj/0KjzRjocL4pco/tGi1zIy0+sSF\ndDKVw+rK/1iQNyrjo/5Cxy1VgL1CQcD5hCeoB/q1dOC7M6khUzpZGiTyrZbjo5wM\nd1o+pSJkzykfP/n1sK+rYqSSG6jthM917F6wgUBzBvEhcquijfA/OJd71jfAlQjt\nlnimyu8EhUrt8hZ187H55nqKA53IZf2fApLooQz6SEwD9KMyRI8IHPMokjo0pih5\neZASGYlXg/3i0sobZeIqoMEtdfbohLFeRA5SzAQQfWMiqgfnq1FICiBccAxrjQPa\n6xWwG0J5H9pP+fhPHDN3h6OyFG0C5VvNdoXehMPNwQKBgQDiXkBvcb1GbZ0Dnb9M\n6Od+iA9yn49Xm+T50k3ci6eiYC7ORxyOAiDGR4CgqhGOUFTXSyljCVmc6hrDNWab\nclfs25mlkaM76q3NDpOxUaaT1VXYivivZbE7h0P6VByXCSFpY5ypetipSxu8CHtS\nlL3OshNIvCzJnLjTymB8+higyQKBgQDegPxe9L4kAa5y7kYMsCHqV/ZULPTEUfBY\n808y5ln1KyxlQhFPTHuljhtEjCN4zDE5psmI+yRzaC89f21fbJ+42rRkH5zPlYZm\ndgheLE6GvSuv9jTYPf3qxWBe24RLOOHzGJmVv/L+xEJpz11bTfS+M4gZ44rED7HV\nfmfHvKYcoQKBgQCbham7Z2dk1bZEX8KosnMpaY1DcQBoboC4apZ36bL4SiCeNBkY\nL7oYv9NNjsqU/ffsGoWKt0fMGMLeTvf54GssHgvHxvFhHvDdqyApeTF6690Y8xG8\nX5+OiHZZrCQgWHOOFpPxlKb6WNHrM+CWcf6d3ZaGKFKVCYmqaKY19xWokQKBgATG\n4iQrvvVI7/TZtrlJAsFkOA6glHSuialvN9EQ7vd7gM1/uJ1qN/Fa9qznEU/jml7x\nfLwrICI2J2V7md6Fl3xBfcP0hcpTHHqQqCdVbi4oW4rAj2vhENV8fVAsCFARHZC5\ng3qaj1322rIo2IlASDPZKV/c6brB14CM4S+BllNhAoGAb25vnbB9EPOA+fRugdxF\nGwPpDqgavRemqrHZc3uQJH8lM6B/B1KwNm/mCdAu+bC8RiWmdvX0V7H10f71JPNO\nNaPufrwnHDtHFNHxR9etDXwpMODTxl6TLMWBkQSgQ9EytlMss5gYDufjzE8vj1QW\n6EMMHS6lsjGgfwJijT2vSHc=\n-----END PRIVATE KEY-----\n",
  "client_email": "vision-ocr-inventario@plucky-point-420713.iam.gserviceaccount.com",
  "client_id": "115410843788973304327",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "https://www.googleapis.com/robot/v1/metadata/x509/vision-ocr-inventario%40plucky-point-420713.iam.gserviceaccount.com",
  "universe_domain": "googleapis.com"
}


  PropertiesService
    .getScriptProperties()
    .setProperty('VISION_SERVICE_ACCOUNT', JSON.stringify(json));

  Logger.log('Credenciais Vision salvas com sucesso.');
}
