# Cloud icons, credits and licenses

## Agent prompt

```text
Help me complete my task in Slatebox using the official app guide. Ask which outcome I want, then walk me through the relevant steps and verify it on my slate.

Read https://docs.slatebox.com/Using-Slatebox/icon-credits.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Using-Slatebox/icon-credits.md.
```

Slatebox includes four official icon sets for architecture diagrams: the **AWS**, **Azure**, **Google Cloud** and **Kubernetes** icons. They are free on every slate, in Slatebox Cloud and on your own server. Each icon looks exactly as its owner publishes it. Slatebox never redraws, crops or recolors it.

The app has the same information at **/credits** (for example, `https://app.slatebox.com/credits`).

## Use the icons

- **On the canvas:** select a note and open **Shape**. Under **Technical shapes**, choose **AWS icons**, **Azure icons**, **Google Cloud icons** or **Kubernetes icons**, or type a service name such as `s3`, `cloud run`, `storage account` or `deployment`. The icon becomes the note's picture.
- **From an agent:** `search_icons` and `list_shapes` (with `pack` set to `aws-icons`, `azure-icons`, `gcp-icons` or `kubernetes-icons`) return the icons with `kind: "picture"`. Each icon also comes with its credit and license. `apply_shape` with an id such as `pack:azure-icons/storage-accounts` adds the icon as its own note on each note you name. The icon note is grouped with the note, and the note's words move below the icon.
- **Living architecture:** when Living architecture knows a part's vendor, the map draws that vendor's icon. An AWS, Azure or Google Cloud Terraform resource gets its vendor's icon. A Kubernetes workload gets the Kubernetes icon for its kind. The slate's legend credits each icon set and gives its trademark notice.

Common services map to the same roles whatever the vendor: S3, Azure Storage and Cloud Storage are object storage; Lambda, Azure Functions and Cloud Functions are functions; and EKS, AKS and GKE are Kubernetes clusters.

## AWS Architecture Icons

- **By:** Amazon Web Services, Inc. or its affiliates. The icons come from AWS's own [AWS Icons for PlantUML](https://github.com/awslabs/aws-icons-for-plantuml) package.
- **License:** [CC BY-ND 2.0](https://creativecommons.org/licenses/by-nd/2.0/). The package says: "The icons provided in this package are made available to you under the terms of the CC-BY-ND 2.0 license." Slatebox redistributes the icons verbatim, with this credit and the license, and makes no derivative of them.
- **Credit:** "AWS Architecture Icon, © Amazon Web Services, Inc. or its affiliates, from AWS Icons for PlantUML, CC BY-ND 2.0".
- **Trademarks:** Amazon Web Services, AWS and the names of AWS services are trademarks of Amazon.com, Inc. or its affiliates. Slatebox is not affiliated with, sponsored by or endorsed by Amazon Web Services.

## Azure architecture icons

- **By:** Microsoft Corporation. Azure Public Service Icons V25, from <https://learn.microsoft.com/en-us/azure/architecture/icons/>.
- **Terms:** "Microsoft permits the use of these icons in architectural diagrams, training materials, or documentation. You may copy, distribute, and display the icons only for the permitted use unless granted explicit permission by Microsoft. Microsoft reserves all other rights."
- **Rules:**
  - Use the icons to show how Azure products work together, as they appear in Azure.
  - Put the product name near the icon.
  - Don't crop, flip, rotate, distort or change an icon.
  - Don't use an Azure icon to stand for your own product or service.
- **Trademarks:** Microsoft, Azure and the names of Azure products are trademarks of the Microsoft group of companies. Slatebox is not affiliated with, sponsored by or endorsed by Microsoft.

## Google Cloud icons

- **By:** Google LLC. These are Google's product icons as Google publishes them in its own repository, [GoogleCloudPlatform/terraform-dynamic-javascript-webapp](https://github.com/GoogleCloudPlatform/terraform-dynamic-javascript-webapp/tree/main/infra/google-cloud-icons).
- **License:** [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0), the license of that repository. Slatebox keeps the license text beside the icons and changes nothing. Apache-2.0 grants no trademark rights, so the names are used only to say which service a part is.
- **Trademarks:** Google Cloud and the names of Google Cloud products are trademarks of Google LLC. Slatebox is not affiliated with, sponsored by or endorsed by Google.

## Kubernetes icons

- **By:** The Kubernetes Authors. The Kubernetes Icons Set, from <https://github.com/kubernetes/community/tree/master/icons>.
- **License:** Apache-2.0 or CC BY 4.0, at your choice. Slatebox uses the set under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), unchanged, with the credit "Kubernetes Icons Set, © The Kubernetes Authors, CC BY 4.0".
- **Trademarks:** Kubernetes is a registered trademark of The Linux Foundation. Use of it as a trademark is subject to [The Linux Foundation's Trademark Usage Guidelines](https://www.linuxfoundation.org/trademark-usage/). Slatebox is not affiliated with or endorsed by The Linux Foundation or the Kubernetes project.

## License of the icon files

Slatebox is open source under the MIT License, but these icon files are not. Each set keeps its owner's terms, as listed above and in [THIRD_PARTY.md](https://github.com/Slatebox/slatebox/blob/main/THIRD_PARTY.md). The files are in `web/app/private/vendor-icons/`, exactly as downloaded.
